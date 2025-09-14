'use client';

import Link from 'next/link';
import Image from 'next/image';
export default function RegistraLogin({ toggleLogin }) {
    return (
        <Link
            href="#"
            onClick={toggleLogin}
            className="flex items-center gap-[10px] bg-[#3F9FF2] text-white sm:px-[24px] sm:px-[16px] px-[16px] py-[12px] rounded-[8px] text-sm font-medium transition cursor-pointer hover:bg-[#1E507B]"
        >
            <Image src="/images/Chat Multiple.svg" className='hidden sm:flex' width={24} height={24} alt="ورود خروج" />
            <span className="sm:text-[16px] text-[12px]"> ورود/ ثبت نام</span>
        </Link>
    )
}