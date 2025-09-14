
import Image from "next/image"
import Link from "next/link"

export default function FinancialSupport({className}) {
    return (
        <div className={className}>
           

            {/* متن پایین */}

            <div className="w-full rounded-[16px] px-[20px] py-[14px] flex flex-col gap-[16px] border-2 border-[#EFF0F2]" >
                <div className="flex flex-col gap-[8px]">

                    <p className=" leading-[210%] font-[500] md:text-[#3A3D4D] text-[#06C270] text-[13px] leading-[180%] text-right md:text-[16px]">
                    در صورتی که این ابزار برای شما کاربردی بوده است برای توسعه آن و سایر ابزارها با حمایت مالی همراه ما باشید.
                    </p>
                  <Link href="#" className="flex gap-[10px] items-center transition-colors hover:bg-[#1E507B] justify-center bg-[#06C270] md:px-[24px] px-[16px] max-h-[40px] h-full py-[16px] rounded-[8px] flex-1 max-w-full">
                   <Image src="/images/heart.svg" width={20} height={14}/>
                        <span className="whitespace-nowrap font-bold text-[#fff] sm:text-[14px] text-[12px]">حمایت مالی</span>
                    </Link>
                </div>


            </div>
        </div>
    )

}