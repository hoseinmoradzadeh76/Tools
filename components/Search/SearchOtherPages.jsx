'use client';
import { useSearch } from "@/context/SearchContext";


export default function SearchOtherPages() {
    const { searchTerm, setSearchTerm } = useSearch();

    return (

        <div className="w-full height-[48px]">
            <div className="relative">
                <input
                    type="text"
                    className={` w-full bg-white border-2 border-[#CFD1D9] rounded-[8px] md:px-4 py-2 px-[16px] placeholder-18 focus:outline-none sm:text-[18px] text-[14px] text-[#3A3D4D]`}
                    placeholder="مثلا: رسم نمودار"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <img src="/images/Search.svg" alt="سرچ" className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] absolute sm:left-3 left-5 top-1/2 transform -translate-y-1/2 text-[#3A3D4D]" />
            </div> 
        </div>

    );
}
