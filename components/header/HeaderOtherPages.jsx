

import Menu from "@/components/menu/Menu";
import SearchOtherPages from "@/components/Search/SearchOtherPages";
export default function HeaderOtherPages() {
    return (
        <>
        <header className="bg-gradient-to-b from-[#FFFFFF] to-[#CFD1D9] text-[#3A3D4D] px-[24px]  lg:px-10 xl:px-18 2xl:px-[250px] sm:py-[32px] py-[20px]
        " style={{
                background: `
          radial-gradient(circle, #FFFFFF 30%, #CFD1D9 100%),`
            }} >
            <Menu />
            <div className="flex flex-col items-center gap-[10px] lg:flex-row py-[14px] mx-auto xl:max-w-[1328px]">
                <div className="hidden md:flex flex items-center lg:w-[411px] md:w-[411px]">
                    <img src="/images/image 1.svg" className="md:w-[88px] md:h-[88px]" alt="عکس ابزار" />
                    <p className="lg:text-[30px] md:text-[28px] xl:text-[30px] whitespace-nowrap  font-bold text-right text-[#3A3D4D]">دنبال چه <span className="text-[#E64820]">ابزاری</span> هستید؟</p>
                </div>
                <div className="flex-1 flex md:max-w-[530px] min-w-[312px] w-full items-center justify-start">
                    <SearchOtherPages/>
                </div>
            </div>
        </header>
        
        </>
    );
}
