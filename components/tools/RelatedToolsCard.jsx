export default function RelatedToolsCard({name}) {
    return (
        <div className="w-[50%] md:w-[25%] ">
            <div className="bg-white w-full gap-[6px] rounded-[16px] border-2 border-[#EFF0F2] py-[24px] px-[10px] flex flex-col items-center text-center box-border">
                {/* آیکون */}
                <div className="flex gap-[10px] items-center justify center">
                    <img src="/images/bag.svg" alt="تاریخ" className="w-[20px] h-[15px]" />
                    <h3 className="md:text-[16px] text-[12px] font-bold text-[#3A3D4D] ">{name}</h3>
                </div>
                <p className="text-gray-600 text-sm hidden md:flex">تاریخ و زمان</p>
            </div>
        </div>
    )
}