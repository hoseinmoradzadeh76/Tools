'use client';

import Menu from "../menu/Menu";

import Tools from "../tools/ToolsSearch";

export default function Header() {

    return (
        <header className="bg-gradient-to-b from-[#FFFFFF] to-[#CFD1D9] text-[#3A3D4D] px-4 md:px-8  lg:px-10 xl:px-18 2xl:px-[250px] sm:py-[40px] py-[20px]
        " style={{
        background: `
          radial-gradient(circle, #FFFFFF 30%, #CFD1D9 100%),
        `,
      }} >
        <Menu/> 
        <Tools/>
        </header>
    );
}
