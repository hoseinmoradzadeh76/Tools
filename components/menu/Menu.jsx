'use client';

import { useState } from 'react';
import Link from 'next/link';

import MenuItems from './MenuItems';
import MenuMobile from './MenuMobile';
import RegistraLogin from './RegistraLogin';

export default function Header() {
    const [loggedIn, setLoggedIn] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleLogin = () => setLoggedIn(!loggedIn);
    const toggleMenu = () => setMenuOpen(!menuOpen);
    const items = [
        { id: "1", label: "ابزار", href: "#" },
        { id: "2", label: "دانلود", href: "#" },
        { id: "3", label: "تماس با ما", href: "#" },
    ];
    return (
        <div className="flex items-center justify-between xl:max-w-[1328px] mx-auto relative">

            {/* سمت چپ: لوگو و منو */}
            <div className="flex items-center gap-[8px]">
                <Link href="/" className="flex gap-[16px] items-center">
                    <img src="/images/Traced Image.svg" className="w-[30px] h-[30px] sm:w-[40px] sm:h-[40px]" alt="لوگوی سایت" />
                    <span className="sm:text-[20px] md:flex hidden text-[14px] font-bold text-[#3A3D4D]">نام سایت</span>
                </Link>

                {/* منوی دسکتاپ */}
                <nav className="hidden md:flex">
                    {items.map((item, index) => (
                        <MenuItems key={item.id} name={item.label} isLast={index === items.length - 1} href={item.href} />
                    ))}


                </nav>
            </div>


            <div className="flex items-center gap-4">
                <RegistraLogin toggleLogin={toggleLogin} />

                {/* آیکون همبرگر فقط موبایل */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden px-[10px] py-[8px] cursor-pointer rounded-[8px] bg-[#FFFFFF] focus:outline-none"
                    aria-label="باز کردن منوی موبایل"
                >
                    {/* آیکون همبرگر */}
                    <img src='/images/Navigation.svg' className='w-[24px] h-[24px]' />
                </button>
            </div>


            {menuOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setMenuOpen(false)} />
                    <div
                        className={`fixed top-0 left-0 h-full z-50 w-[90%] max-w-xs shadow-lg flex flex-col
    backdrop-blur-[28px]
    transform transition-transform duration-300 ease-in-out
    ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
                        style={{ boxShadow: '0 4px 20px rgba(63, 159, 242, 0.6)' }}
                    >

                        {/* دکمه ضربدر */}
                        <button
                            onClick={() => setMenuOpen(false)}
                            className="p-[20px]  self-end cursor-pointer focus:outline-none"
                            aria-label="بستن منوی موبایل">
                            <div className="p-[10px] rounded-[8px] bg-[#3F9FF2]">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </div>
                        </button>

                        {/* لینک‌ها */}
                        <nav className="flex flex-col w-full max-h-[144px]">
                            {items.map((item) => (
                                <MenuMobile key={item.id} name={item.label} href={item.href} />
                            ))}

                        </nav>
                    </div>
                </>
            )}
        </div>
    );
}
