"use client"

import FooterHeader from "./FooterHeader";
import ContianerFooter from "./ContianerFooter";
import SocialMediaFooter from "./SocialMediaFooter";
import FooterButtons from "./FooterButtons";

export default function Footer() {
    return (
        <footer>
            <div className="text-[#3A3D4D] px-4 md:px-6 lg:px-10 xl:px-18 2xl:px-[250px] md:py-[56px] py-[24px] bg-[#1D1F26]" >
                <div className="flex gap-[32px] md:flex-row flex-col xl:mx-auto xl:max-w-[1328px]">
                    <div className="flex-1 flex flex-col gap-[16px]">

                        <FooterHeader />
                        <ContianerFooter />
                    </div>

                    <FooterButtons/>
                </div>

            </div>
            <div className="bg-[#262933] px-2 xl:px-28">
                <div className="mx-auto py-[24px] xl:max-w-[1328px]">
                    <h2 className="text-center sm:text-[14px] text-[11px] text-[#FFFFFF] sm:font-bold font-[500] mb-4">نام سایت | 2025 تمامی حقوق محفوظ است</h2>
                  <SocialMediaFooter/>
                </div>
            </div>
        </footer>
    )
}