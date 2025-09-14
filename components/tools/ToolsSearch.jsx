
import Search from "../Search/Search";
export default function ToolsSearch() {
    return (
        <div className="flex flex-col gap-[10px] lg:flex-row py-[24px] mx-auto xl:max-w-[1328px]">
            <div className="flex-1 flex items-center lg:w-[798px] w-[312px] md:w-[540px] mx-auto">
                <img src="images/image 1.svg" className="md:w-[214px] md:h-[214px] w-[120px] w-[120px]" alt="عکس ابزار" />
                <p className="lg:text-[34px] md:text-[32px] xl:text-[48px] whitespace-nowrap text-[24px] font-bold text-right text-[#3A3D4D]">دنبال چه <br/><span className="text-[#E64820]">ابزاری</span> هستید؟</p>
            </div>
            <div className="flex-1 flex lg:justify-end justify-center mt-10">
                <Search/>
            </div>
        </div>
    )
}