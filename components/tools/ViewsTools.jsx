
import Image from "next/image"
import OpinionForm from "./OpinionForm"
import ViewsToolsItems from "./ViewsToolsItems"

export default function ViewsTools() {
    const viewsTools = [{ id: "1", nameUser: "احمد کاظمی", dateUser: "۱۱ شهریور ۱۴۰۳", userMessage: "درود خدمت ادمین محترم سایت خوبی دارید و محاسبات مفید و کاربردی داره به نوبه خودم متشکرم.چیزی که من نیاز داشتم این بود که برنامه برام محاسبه کنه که بعنوان مثال چهل ماه بعد از تاریخ امروز ، مصادف با چه تاریخ و زمانی هست که این مقدور نبود.", managerDate: "۱۲ شهریور ۱۴۰۳", managerMessage: "مرسی از پیشنهاد شما. حتما اضافه میشه 🙏" },
    { id: "2", nameUser: "رضا شریفی", dateUser: "۱۱ شهریور ۱۴۰۳", userMessage: "خیلی عالی دستتون درد نکنه فقط میشد تاریخ باستانم داخلش اضافه کنید", managerDate: "", managerMessage: "" }]
    return (
        <>
            {/* هدر با آیکون */}
            <div className="flex items-center rounded-[16px] px-[20px] py-[14px] gap-[10px]"
                style={{
                    background: `radial-gradient(circle at center, #DFE0E6 30%, #EFF0F2 100%)`
                }}>
                <img src="/images/Views.svg" alt="ابزار ها" className="md:w-[24px] md:h-[24px] w-[20px] h-[20px] text-[#000]" />
                <p className="text-[#3A3D4D] md:text-[20px] text-[14px] font-bold">دیدگاه ها</p>
            </div>

            {/* متن پایین */}

            <div className="w-full rounded-[16px] p-[32px] flex flex-col gap-[16px] border-2 border-[#EFF0F2]" >
              {viewsTools.map((item)=>(<ViewsToolsItems key={item.id} nameUser={item.nameUser} dateUser={item.dateUser} userMessage={item.userMessage} managerDate={item.managerDate} managerMessage={item.managerMessage}/>))}
                
                <div className="flex flex-col gap-[8px]">
                    <div className="flex w-full" >
                        <div className="flex items-center gap-[10px] py-[10px] rounded-[8px] justify-center">

                            <Image src="/images/Views.svg" alt="عکس" width={24} height={24} />

                            <div className="flex flex-col ">
                                <span className="whitespace-nowrap font-bold text-[#3A3D4D] text-[16px] md:text-[18px]" >دیدگاه شما</span>

                            </div>

                        </div>
                    </div>

                    <OpinionForm />
                </div>

            </div>
        </>
    )

}