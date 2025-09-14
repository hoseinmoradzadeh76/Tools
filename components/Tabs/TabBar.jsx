import Image from "next/image"
export default function TabBar({ id, idName, name, src, alt, onSelectTab, activeTab }) {
    return (
        <button

            onClick={() => onSelectTab(idName)}
            className={`sm:text-[14px] cursor-pointer text-[12px] whitespace-nowrap sm:font-bold font-[500] text-[#262933] flex-1 flex items-center justify-center py-[16px] sm:px-[24px] px-[16px] rounded-[8px] h-[40px] transition-colors hover:bg-[#1E507B] hover:text-white ${activeTab === idName ? "bg-[#3F9FF2] text-white" : "bg-[#0000000F] text-black"
                }`} key={id}
        >
            <Image
                src={src}
                alt={alt}
                width={20}
                height={20}
                className={`hover:text-white ml-2 sm:w-[20px] sm:h-[20px] w-[15px] h-[15px] ${activeTab === idName ? "invert" : "invert-0"
                    }`}
            />
            {name}
        </button>


    )
}