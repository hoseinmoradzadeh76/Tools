import Link from "next/link";
export default function FooterButtonsItem({ id, name }) {
    return (<Link href="#" key={id} className="flex items-center transition-colors hover:bg-[#1E507B] justify-center bg-[#3A3D4D] md:px-[28px] px-[16px] max-h-[40px] h-full py-[16px] rounded-[8px] flex-1 max-w-[100px] md:max-w-full">
        <span className="whitespace-nowrap font-bold text-white sm:text-[14px] text-[12px]">{name}</span>
    </Link>)
}