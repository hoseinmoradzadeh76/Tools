"use client"
import { useState } from "react";
import Image from "next/image";
export default function OpinionForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        comment: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // اینجا می‌تونی فرم رو ارسال کنی یا پردازش کنی
        alert(`نام: ${form.name}\nایمیل: ${form.email}\nدیدگاه: ${form.comment}`);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-[16px]" >
            <div className="flex flex-col md:flex-row gap-[16px] md:max-w-[700px] max-w-[280px]">
                <div className="md:max-w-[342px] max-w-[280px] w-full flex gap-[8px] flex-col">
                    <label htmlFor="name" className="block md:text-[16px] text-[14px] font-[500] text-[#3A3D4D]">
                        نام شما
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="مثلا: رضا محمدی"
                        required
                        className="w-full border-[2px] h-[48px] border-[#EFF0F2] rounded-[8px] px-4 placeholder-[#808599]"
                    />
                </div>

                <div className="md:max-w-[342px] max-w-[280px] w-full flex gap-[8px] flex-col">
                    <label htmlFor="email" className="block md:text-[16px] text-[14px] font-[500] text-[#3A3D4D]">
                        ایمیل شما
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="مثلا: example@gmail.com"
                        required
                        className="w-full border-[2px] h-[48px] border-[#EFF0F2] rounded-[8px] px-4 placeholder-[#808599]"
                    />
                </div>
            </div>
            <div className="flex flex-col gap-[8px] ">
                <label htmlFor="comment" className="block md:text-[16px] text-[14px] font-[500] text-[#3A3D4D]">
                    دیدگاه شما
                </label>
                <textarea
                    id="comment"
                    name="comment"
                    value={form.comment}
                    onChange={handleChange}
                    placeholder="دیدگاه خود را بنویسید"
                    required
                    rows={4}
                    className="w-full border-[2px] border-[#EFF0F2] rounded-[8px] p-4 placeholder-[#808599]"
                />
            </div>
<div className="flex items-center justify-end  w-full">
            <button className="flex items-center cursor-pointer gap-[10px] bg-[#0F87EF] hover:bg-[#1E507B] transition-colors py-[10px] px-[12px] rounded-[8px] sm:px-[24px] sm:py-[12px] md:w-[136px] w-[107px] justify-center">
                <Image src="/images/Chat Multiple.svg" alt="ثبت نظر" width={20} height={17} />
                <span className="whitespace-nowrap font-[700] text-[#ffffff] text-[12px] md:text-[14px]" >ثبت نظر</span>
            </button>
            </div>
        </form>
    );
}
