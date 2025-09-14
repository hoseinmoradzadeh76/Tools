import Image from "next/image"

export default function ViewsToolsItems({id,nameUser,dateUser,userMessage,managerDate,managerMessage}) {
    return (<div key={id} className="flex flex-col gap-[16px]">
        <div className="flex flex-col gap-[8px]">
            <div className="flex w-full justify-between items-center" >
                <div className="flex items-center gap-[10px] py-[10px] rounded-[8px] justify-center">
                    <span className="bg-[#CFD1D9] w-[48px] h-[48px] flex items-center justify-center rounded-[23px]">
                        <img src="/images/user.png" className="rounded-[23px] w-[32px] h-[31px]" />
                    </span>
                    <div className="flex flex-col">
                        <span className="whitespace-nowrap font-[700] text-[#3A3D4D] text-[14px] md:text-[16px]" >{nameUser}</span>
                        <span className="whitespace-nowrap font-[500] text-[#808599] text-[12px]" >{dateUser}</span>
                    </div>

                </div>
                <button className="flex h-[40px] items-center cursor-pointer bg-[#0F87EF] hover:bg-[#1E507B] hover:text-[#3A3D4D]  transition-colors rounded-[8px] px-[15px] justify-center">

                    <Image src="/images/oblique.svg" alt="" width={16} height={12} />
                </button>

            </div>

            <p className="font-Medium text-[#3A3D4D] text-[12px] text-right md:text-[16px]">
               {userMessage}
            </p>
        </div>
        <div className="flex flex-col gap-[8px] bg-[#EFF0F2] rounded-[12px] p-[20px]">
            <div className="flex w-full" >
                <div className="flex items-center gap-[10px] py-[10px] rounded-[8px] justify-center">
                    <span className="bg-[#CFD1D9] w-[48px] h-[48px] flex items-center justify-center rounded-[23px]">
                        <Image src="/images/Traced Image.svg" alt="عکس" className="rounded-[23px] " width={32} height={31} />
                    </span>
                    <div className="flex flex-col ">
                        <span className="whitespace-nowrap font-[700] text-[#3A3D4D] text-[14px] md:text-[16px]" >مدیر سایت</span>
                        <span className="whitespace-nowrap font-[500] text-[#808599] text-[12px]" >{managerDate}</span>
                    </div>

                </div>

            </div>
            <p className="font-Medium whitespace-nowrap text-[#3A3D4D] text-[12px] text-right md:text-[16px]">
                {managerMessage}
            </p>
        </div>
        <div className="h-[2px] bg-[#EFF0F2] w-[calc(100%+64px)] mx-[-32px] my-4"></div>
    </div>)
}