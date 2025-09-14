import Image from "next/image"
export default function Hottest({ id, name, icon, alt }) {
    return (<button key={id} className="flex items-center cursor-pointer gap-[10px] bg-[#0000000F] hover:bg-[#fff] transition-colors py-[10px] px-[12px] rounded-[36px] sm:px-[24px] sm:py-[12px] w-[42%] sm:w-auto justify-center">
        <Image src={icon} alt="" width={15.5} height={20} />
        <span className="whitespace-nowrap font-[600] text-[#3A3D4D] text-[12px] md:text-[14px]" >{name}</span>
    </button>)
}