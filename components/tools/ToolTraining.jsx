
import Image from "next/image"
import OpinionForm from "./OpinionForm"

export default function ToolTraining() {
    return (
        <>
            {/* هدر با آیکون */}
            <div className="flex items-center rounded-[16px] px-[20px] py-[14px] gap-[10px]"
                style={{
                    background: `radial-gradient(circle at center, #DFE0E6 30%, #EFF0F2 100%)`
                }}>
                <img src="/images/warning.svg" alt="آموزش ابزار" className="md:w-[24px] md:h-[24px] w-[20px] h-[20px] text-[#000]" />
                <p className="text-[#3A3D4D] md:text-[20px] text-[14px] font-bold">آموزش ابزار</p>
            </div>

            {/* متن پایین */}

            <div className="w-full rounded-[16px] px-[20px] py-[14px]p-[32px] flex flex-col gap-[16px] border-2 border-[#EFF0F2]" >
                <div className="flex flex-col md:gap-[8px]">
                    
                        <div className="flex items-center md:py-[20px] py-[16px] rounded-[8px] justify-start">


                            <span className="md:whitespace-nowrap font-[700] text-[#3A3D4D] text-[14px] md:text-[20px]" >تاریخ شمسی، میلادی و قمری امروز به همراه ساعت ایران</span>

                        </div>


                    

                    <p className=" leading-[210%] font-[500] text-[#3A3D4D] text-[13px] pb-[20px] md:px-[30px] text-right md:text-[16px]">
                        امروزه آنقدر مشغله ذهنی ما زیاد شده است که گاهی تاریخ و زمان را فراموش خواهیم کرد. امروز چندم است؟ مناسبت امروز در تقویم چیست؟ تاریخ امروز به میلادی چند است؟ امروز ابزار آنلاین تاریخ امروز کیت ست به تمام این سوالات شما پاسخ خواهد داد. برای استفاده از این ابزار آنلاین نیاز به هیچ کاری نیست، شما حتی یک دکمه را هم کلیک نمی کنید. وارد ابزار تاریخ امروز شوید و ساعت ایران، تاریخ امروز برحسب تاریخ شمسی، میلادی، قمری و مناسبت امروز و فردا را مشاهده کنید.
                    </p>
                </div>






            </div>
        </>
    )

}