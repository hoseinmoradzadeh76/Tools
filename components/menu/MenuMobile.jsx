'use client';

import Link from 'next/link';

export default function MenuMobile({ id, name,href }) {
    return (
        <div className='px-[20px] py-[16px] border-b border-[#00000026]' key={id}>
            <Link
                href={href}
                className="text-[12px] font-bold text-start text-[#3A3D4D] w-full hover:text-[#E64820] transition-colors"
                >
                {name}
            </Link>
        </div>
    )
}