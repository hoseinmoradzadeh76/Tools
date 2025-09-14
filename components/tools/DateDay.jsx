import Image from "next/image"
import Time from "../Time"
export default function DateDay({ icon, name }) {
    return (
        <div className="w-full" >
            {/* هدر با آیکون */}
            <div className="flex items-center px-[20px]  md:py-[14px] py-[12px] gap-[10px] rounded-t-[16px]"
                style={{
                    background: `radial-gradient(circle at center, #DFE0E6 30%, #EFF0F2 100%)`
                }}>
                <img src={`/images/tools/${icon}.svg`} alt={name} className="md:w-[24px] md:h-[24px] w-[20px] h-[20px]" />
                <p className="text-[#3A3D4D] md:text-[20px] text-[14px] font-bold leading-[140%]">تاریخ شمسی، میلادی و قمری امروز به همراه ساعت ایران</p>
            </div>

            {/* متن پایین */}
            <div className="py-[16px] px-[20px] flex flex-col gap-[4px] rounded-b-[16px] border-2 border-[#EFF0F2]">
                <div className="flex items-center flex-col border-b-2 border-[#EFF0F2] md:px-[80px] px-[1px] py-[22px] gap-[20px]">
                    <p className="text-[#3A3D4D] md:text-[20px] text-[14px] text-center font-bold">ساعت به وقت ایران (تهران)</p>
                    <div className="rounded-[12px] py-[16px] px-[40px]" style={{ boxShadow:'0 0 10px 4px rgba(0, 0, 0, 0.1)'}} >
                        <span className="text-[#D02F2F] text-center font-bold md:text-[34px] text-[24px]"><Time /></span>
                    </div>
                </div>
                <div className="flex items-center flex-col border-b-2 border-[#EFF0F2] md:px-[80px] px-[1px] py-[22px] gap-[20px]">
                    <p className="text-[#3A3D4D] md:text-[20px] text-[14px] font-bold">تاریخ شمسی امروز</p>

                    <div className="flex w-full gap-2 md:justify-between md:flex-row flex-col-reverse justify-center" >
                        <span className="text-[#3A3D4D] text-center font-Medium md:text-[16px] text-[14px]">سه شنبه ، ۲۱ مرداد ۱۴۰۴</span>
                        <span className="flex gap-[12px] text-[#3A3D4D] text-center justify-center font-Medium md:text-[18px] text-[16px]">۲۱ <span className="text-[#A0A3B3]">/</span> ۵ <span className="text-[#A0A3B3]">/</span> ۱۴۰۴</span>
                    </div>
                    <div className="flex w-full gap-2 md:justify-between md:flex-row flex-col-reverse justify-center" >
                        <span className="text-[#3A3D4D] text-center font-Medium md:text-[16px] text-[14px]">الثلاثاء ، ۱۸ صفر ۱۴۴۷</span>
                        <span className="flex gap-[12px] text-[#3A3D4D] text-center font-Medium justify-center md:text-[18px] text-[16px]">۲۱ <span className="text-[#A0A3B3]">/</span> ۵ <span className="text-[#A0A3B3]">/</span> ۱۴۰۴</span>
                    </div>
                    <div className="flex w-full gap-2 md:justify-between md:flex-row flex-col-reverse justify-center" >
                        <span className="text-[#3A3D4D] text-center font-Medium md:text-[16px] text-[14px]">Tuesday ، 12 August 2025</span>
                        <span className="flex gap-[12px] text-[#3A3D4D] text-center font-Medium justify-center md:text-[18px] text-[16px]">12 <span className="text-[#A0A3B3]">/</span> 08 <span className="text-[#A0A3B3]">/</span> 2025</span>
                    </div>
                    <p className="text-[#3A3D4D] md:text-[16px] text-[14px] font-Medium text-center">روز حمایت از صنایع کوچک</p>
                </div>
                <div className="flex items-center flex-col  md:px-[80px] py-[22px] gap-[20px]">


                    <div className="flex w-full justify-between" >
                        <button className="flex items-center cursor-pointer gap-[10px] bg-[#0F87EF] hover:bg-blue-100 hover:text-[#3A3D4D] transition-colors py-[10px] px-[12px] rounded-[8px] sm:px-[24px] sm:py-[12px]  sm:w-auto justify-center">
                            <Image src="/images/right.svg" alt="right" width={8} height={12} />
                            <span className="whitespace-nowrap font-[600] text-[#ffffff] text-[12px] md:text-[14px]" >روز قبل</span>
                        </button>
                        <button className="flex items-center cursor-pointer gap-[10px] bg-[#0F87EF] hover:bg-blue-100 hover:text-[#3A3D4D]  transition-colors py-[10px] px-[12px] rounded-[8px] sm:px-[24px] sm:py-[12px]  sm:w-auto justify-center">

                            <span className="whitespace-nowrap font-[600] text-[#ffffff] text-[12px] md:text-[14px]" >روز بعد</span>
                            <Image src="/images/left2.svg" alt="" width={8} height={12} />
                        </button>

                    </div>


                </div>
            </div>
        </div >
    )
}