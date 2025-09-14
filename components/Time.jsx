"use client"
import { useState, useEffect } from "react";

export default function Time() {
    const [time, setTime] = useState("");

    useEffect(() => {
        function updateTime() {
            const now = new Date();
            // فرمت ساعت: ساعت:دقیقه:ثانیه (فارسی)
            const formattedTime = now.toLocaleTimeString('fa-IR', { hour12: false });
            setTime(formattedTime);
        }

        updateTime(); // اولین بار فوری اجرا بشه
        const intervalId = setInterval(updateTime, 1000); // هر ثانیه آپدیت کن

        return () => clearInterval(intervalId); // پاک کردن تایمر موقع unmount
    }, []);

    return (
            <>{time}</>
    );
}
