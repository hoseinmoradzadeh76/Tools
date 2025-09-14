'use client';

import Link from 'next/link';

export default function MenuItems({id,name,isLast,href}) {
    return (
        <div className={`px-[24px] ${!isLast ? "border-l-2 border-[#CFD1D9]" : ""}`} key={id}>
            <Link href={href} className="text-[16px] font-bold text-[#3A3D4D] hover:text-[#E64820] transition-colors">{name}</Link>
        </div>
    )
}