'use client';
import { useSearch } from "@/context/SearchContext";
import Hottest from './Hottest';

export default function SearchTools() {
    const { searchTerm, setSearchTerm } = useSearch();
    const items = [
        { id: "1", label: "مهاسبه نرخ وام", icon: "/images/Shape.svg",alt:"آیکون 1" },
        { id: "2", label: "تقویم", icon: "/images/Shape.svg",alt:"آیکون 2" },
        { id: "3", label: "تقویم", icon: "/images/Shape.svg",alt:"آیکون 3" },

    ];
    return (

        <div className="w-full height-[48px] sm:max-w-[570px] max-w-[312px]">
            <div className="relative">
                <input
                    type="text"
                    className={` w-full bg-white border-2 border-[#CFD1D9] rounded-[8px] px-4 py-2 placeholder-18 focus:outline-none sm:text-[18px] text-[14px] text-[#3A3D4D]`}
                    placeholder="مثلا: رسم نمودار"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <img src="/images/Search.svg" alt="سرچ" className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] absolute sm:left-3 left-5 top-1/2 transform -translate-y-1/2 text-[#3A3D4D]" />
            </div>


            <div className="w-full flex lg:justify-end justify-center items-center gap-[12px] py-[18px] ml-0 sm:mt-0 mt-2">

                <div className="text-center hidden md:block md:text-right">
                    <p className="text-[14px] font-bold text-[#3A3D4D] whitespace-nowrap">داغ ترین ها:</p>
                </div>

                <div className="flex flex-col md:flex-row gap-[12px]">

                    <div className="block md:hidden mb-2 text-center">
                        <p className="text-[12px] font-bold text-[#3A3D4D] whitespace-nowrap">داغ ترین ها:</p>
                    </div>

                    {/* دکمه‌ها */}
                    <div className="flex flex-wrap justify-center gap-[12px] md:justify-start">
                        {items.map((item) => (
                            <Hottest key={item.id} name={item.label} icon={item.icon} />
                        ))}
                        
                    </div>

                </div>

            </div>
        </div>

    );
}
