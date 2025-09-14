import ButtonGroupNav from "../ButtonGroupNav";
import AboutTool from "./AboutTool";
import CardTools from "./CardTools";
import FinancialSupport from "./FinancialSupport";
import VideoTutorial from "./VideoTutorial";


export default function toolsContent({ icon, name }) {
    return (
        <div className="flex flex-col md:gap-[16px] gap-[12px] px-[24px] lg:px-10 xl:px-18 2xl:px-[250px] md:py-[32px] py-[12px] w-full ">
            <div className="mx-auto 2xl:max-w-[1328px] flex flex-col gap-[16px]">
                <ButtonGroupNav />
                <div className="flex items-center md:gap-[20px] gap-[10px] ">
                    <img src={`/images/tools/${icon}.svg`} alt={name} className="md:w-[28px] md:h-[28px] h-[20px] w-[20px]" />
                    <p className="text-[#3A3D4D] md:text-[30px] text-[14px] font-bold leading-[140%]">تاریخ شمسی، میلادی و قمری امروز به همراه <span className="block md:inline"> ساعت ایران</span>
                    </p>
                </div>
                <div className="flex min-h-screen gap-[20px]">
                    {/* کانتینر اصلی محتوا */}
                    <main className="md:max-w-[980px] w-full sm:min-w-[320px] max-w-[312px] bg-white">
                        <CardTools icon={icon} name={name} />
                    </main>
                    {/* سایدبار */}
                    <aside className="max-w-[328px] w-full lg:flex hidden text-white flex flex-col gap-[20px]">
                        <AboutTool />
                        <VideoTutorial />
                        <FinancialSupport />
                    </aside>

                </div>
            </div>
        </div>
    )
}