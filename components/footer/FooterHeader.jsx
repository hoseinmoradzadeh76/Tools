import Image from "next/image";
import Link from "next/link";
export default function FooterHeader() {
    return (
                
                        <Link href="/" className="flex gap-[16px] items-center text-start">
                            <Image src="/images/Vector.svg" width={45} height={45} alt="لوگوی سایت" />
                            <span className="sm:text-[20px] text-[14px] font-bold text-[#0F87EF]">نام سایت </span>
                        </Link>
            )}