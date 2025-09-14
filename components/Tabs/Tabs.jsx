'use client';

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

import iconTools from "../iconTools"; // فرض کردم همینجاست
import { useSearch } from "@/context/SearchContext";
import TabBar from "./TabBar";
import TabsMobile from "./TabsMobile";
import Link from "next/link";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");
  const [tools, setTools] = useState([]);
  const { searchTerm, setSearchTerm } = useSearch();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const containerRef = useRef();


  useEffect(() => {
    fetch("/data/tools.json")
      .then((res) => res.json())
      .then((data) => setTools(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (searchTerm.trim() !== "") {
      setActiveTab("all");
    }
  }, [searchTerm]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const items = [
    { id: "1", idName: "all", label: "همه ابزارها", icon: "images/Relatedtools.svg", alt: "ابزارها" },
    { id: "2", idName: "recent", label: "آخرین بار استفاده شده", icon: "images/tabs/Shape (1).svg", alt: "آخرین" },
    { id: "3", idName: "popular", label: "محبوب‌ترین‌ها", icon: "images/Shape.svg", alt: "محبوب‌ترین‌ها" },
  ];

  function onSelectTab(id) {
    setActiveTab(id);
    setIsMobileOpen(false);
    if (id === "all") setSearchTerm("");
  }

  // فیلتر ابزارها بر اساس تب و سرچ
  const filteredTools = () => {
    if (activeTab === "all") {
      if (searchTerm.trim() !== "") {
        return tools.filter((tool) =>
          tool.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      return tools;
    } else if (activeTab === "popular") {
      return tools.filter((tool) => tool.popular);
    } else if (activeTab === "recent") {
      return [...tools].sort(
        (a, b) => new Date(b.lastUsed) - new Date(a.lastUsed)
      );
    }
    return [];
  };

  return (
    <div
      className="relative text-[#3A3D4D] px-4 lg:px-8 xl:px-16 pb-[45px] pt-[68px]"
      style={{
        background: `
          radial-gradient(circle, #2382D4 30%, #1E507B 100%),
          url('/images/f2607584451f6dd349ee42151b629055bbac404f.png') no-repeat center center / cover
        `,
      }}
    >
      {/* منوی تب‌ها */}
      <div
        ref={containerRef}
        className="absolute left-1/2 top-[-30px] transform -translate-x-1/2 md:max-w-[565px] max-w-[312px] w-full bg-[#EFF0F2] border-3 border-[#ffffff] mb-4 rounded-[8px] overflow-hidden z-10" >
      
        <TabsMobile
          items={items}
          onSelectTab={onSelectTab}
          activeTab={activeTab}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />

        {/* دسکتاپ: تب‌های افقی */}
        <div className="hidden md:flex gap-[10px] h-[60px] items-center px-[10px] py-0">

          {items.map((item) => (
            <TabBar key={item.id} idName={item.idName} src={item.icon} name={item.label} alt={item.alt} onSelectTab={onSelectTab} activeTab={activeTab} />
          ))}
        </div>


      </div>

      {/* لیست ابزارها */}
      <ul className="flex flex-wrap -mx-3 sm:px-0 px-2 mx-auto xl:max-w-[1328px]">
        {filteredTools().map((tool) => (
          <li
            key={tool.id}
            className="w-1/2 md:w-1/4 items-center px-2 mb-4 flex"
          >
            <Link href={`/tools/${tool.id}`} className="flex-grow justify-center sm:h-full h-[96px] w-full bg-white sm:rounded-[24px] rounded-[12px] border border-[#DFE0E6] px-5 py-8 flex flex-col items-center space-y-3">
              <Image
                src={iconTools[tool.icon]}
                alt={tool.name}
                width={40}
                height={48}
                className="rounded bg-white sm:w-[40px] w-[30px]"
              />
              <div className="sm:text-[24px] text-[12px] sm:font-medium font-bold text-[#3A3D4D]">
                {tool.name}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
