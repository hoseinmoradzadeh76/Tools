"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import tools from "@/public/data/tools.json"; // مسیر فایل JSON

export default function ButtonGroupNav() {
  const pathname = usePathname(); // مثلا "/tools/hoghoogh"
  const segments = pathname.split("/").filter(Boolean); // ["tools", "hoghoogh"]

  const buttons = [{ name: "خانه", path: "/" }];

  if (segments[0] === "tools") {
    buttons.push({ name: "ابزارها", path: "/tools" });

    if (segments[1]) {
      // پیدا کردن ابزار بر اساس slug
      const tool = tools.find((t) => t.slug === segments[1]);

      buttons.push({
        name: tool ? tool.name : segments[1],
        path: pathname,
      });
    }
  }

  return (
    <>
      <div className="flex items-center">
        {buttons.map(({ name, path }, i) => {
          const isLast = i === buttons.length - 1;
          return (
            <div key={path} className="flex items-center">
              <Link href={path}

                className={`flex items-center text-[12px] md:text-[14px] cursor-pointer gap-[6px] md:gap-[10px] transition-colors py-[10px] rounded-[36px] md:px-[24px] sm:py-[10px] sm:w-auto justify-center ${isLast
                  ? "md:bg-[#3F9FF2] md:text-white text-[#0F87EF] cursor-default"
                  : "md:bg-[#0000000F] text-[#808599] hover:bg-blue-100"
                  }`}
                {...(isLast ? { "aria-current": "page" } : {})}  >
                {name === "خانه" && (
                  <img src="/images/home.svg" className="md:w-[19px] w-[14px] md:h-[18px] h-[15px] " aria-hidden="true" />
                )}
                <span className="whitespace-nowrap flex items-center font-[700]  text-[12px] md:text-[14px]" >{name}</span>

              </Link>

              {!isLast && (
                <span className="text-[#808599] mx-2 select-none" aria-hidden="true">
                  <img src="/images/left.svg" className="md:w-[12px] w-[7px] md:h-[12px] h-[12px] inline-block text-[#808599] mr-1" aria-hidden="true" />
                </span>
              )}
            </div>
          );
        })}
      </div>
      
    </>
  );
}
