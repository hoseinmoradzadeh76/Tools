
import Image from "next/image"
import Link from "next/link"

export default function VideoTutorial() {
    return (
        <div>
            {/* هدر با آیکون */}
            <div className="flex items-center bg-[#0F87EF] rounded-t-[16px] px-[20px] py-[14px] gap-[10px]"
            >
                <img src="/images/video.svg" alt="درباره ابزار" className="w-[20px] h-[14px] text-[#000]" />
                <p className="text-[#fff] text-[16px] font-[500]">آموزش ویدیویی</p>
            </div>

            {/* متن پایین */}

            <div className="w-full rounded-b-[16px] px-[20px] py-[14px] flex flex-col gap-[16px] border-2 border-[#EFF0F2]" >
                <div className="flex flex-col gap-[8px]">

                    <p className=" leading-[210%] font-[500] text-[#3A3D4D] text-[14px] leading-[180%] text-right md:text-[16px]">
                        برای مشاهده آموزش ویدیویی این ابزار لینک زیر را دنبال کنید
                    </p>
                   
                    <Link href="#" className="flex gap-[10px] items-center transition-colors hover:bg-[#1E507B] justify-center bg-[#EFF0F2] md:px-[24px] px-[16px] max-h-[40px] h-full py-[16px] rounded-[8px] flex-1 max-w-[100px] md:max-w-full">
                   <Image src="/images/videoblack.svg" width={20} height={14}/>
                        <span className="whitespace-nowrap font-bold text-[#3A3D4D] sm:text-[14px] text-[12px]">آموزش ویدیویی ابزار </span>
                    </Link>
                </div>


            </div>
        </div>
    )

}