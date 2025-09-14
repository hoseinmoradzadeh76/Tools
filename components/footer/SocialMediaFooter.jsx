import Image from "next/image";

export default function SocialMediaFooter() {
    return (

         <div className="flex justify-center gap-[12px]">
                        <a href="#" className="max-w-[56px] flex items-center max-h-[40px] border border-[#4D5266] rounded-[8px] p-[16px] cursor-pointer">
                            <Image src="/images/186-telegram.svg" alt="تلکرام" width={24} height={24} />
                        </a>
                        <a href="#" className="max-w-[56px] flex items-center max-h-[40px] border border-[#4D5266] rounded-[8px] p-[16px] cursor-pointer" >
                            <Image src="/images/linkedin-icon.svg" alt="linkedin" width={24} height={24} />
                        </a>
                        <a href="#" className="max-w-[56px] flex items-center max-h-[40px] border border-[#4D5266] rounded-[8px] p-[16px] cursor-pointer ">
                            <Image src="/images/instagram-2-1.svg" alt="instagram" width={24} height={24} />
                        </a>
                    </div>
    )
}