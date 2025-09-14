
import RelatedToolsCard from "./RelatedToolsCard"

export default function RelatedTools() {
    return (
        <>
            {/* هدر با آیکون */}
            <div className="flex items-center rounded-[16px] px-[20px] py-[14px] gap-[10px]"
                style={{
                    background: `radial-gradient(circle at center, #DFE0E6 30%, #EFF0F2 100%)`
                }}>
                <img src="/images/Relatedtools.svg" alt="ابزار ها" className="md:w-[24px] md:h-[24px] w-[20px] h-[20px] text-[#000]" />
                <p className="text-[#3A3D4D] md:text-[20px] text-[14px] font-bold">ابزار های مرتبط</p>
            </div>

            {/* متن پایین */}

            <div className="flex flex-wrap w-full md:max-w-[960px] min-w-[312px] mx-auto ">
                <RelatedToolsCard name={"تقویم"} />
                <RelatedToolsCard name={"تبدیل تاریخ"} />
                <RelatedToolsCard name={"اوقات شرعی"} />
                <RelatedToolsCard name={"اختلاف دو تاریخ"} />
            </div>

        </>
    )
}