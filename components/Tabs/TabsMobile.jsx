import Image from "next/image";

export default function TabsMobile({ items, onSelectTab, activeTab, isMobileOpen, setIsMobileOpen }) {
    const activeItem = items.find(item => item.idName === activeTab);

    return (
        <>
            {/* دکمه باز/بسته کردن منو */}
            <div
                onClick={() => setIsMobileOpen(prev => !prev)}
                className="md:hidden flex items-center justify-center cursor-pointer relative select-none"
            >
                <button
                    className="flex items-center justify-start px-[16px] gap-2 w-full text-[14px] font-[700] rounded-[8px] h-[40px] transition-colors
                        "
                >
                    <Image
                        src={activeItem?.icon}
                        alt={activeItem?.label}
                        width={20}
                        height={20}
                        className="ml-2 text-[#808599]"
                    />
                    {activeItem?.label || "انتخاب کنید"}
                    <img
                        src="images/direction.svg"
                        className={`w-4 h-4 absolute left-4 top-1/2 transform -translate-y-1/2 transition-transform ${isMobileOpen ? "rotate-180" : "rotate-0"
                            }`}
                    />
                </button>
            </div>

            {/* لیست تب‌ها در حالت باز */}
            {isMobileOpen && (
                <div className="flex flex-col md:hidden gap-2 pb-4 pt-2">
                    {items
                        .filter(item => item.idName !== activeTab)
                        .map(item => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    onSelectTab(item.idName);
                                    setIsMobileOpen(false);
                                }}
                                className="hover:bg-[#1E507B] hover:text-white flex items-center gap-2 text-[#262933] cursor-pointer text-[14px] font-semibold rounded-[8px] py-3 px-4 bg-[#F0F0F0] transition-colors"
                            >
                                <Image src={item.icon} alt={item.label} width={20} height={20} />
                                {item.label}
                            </button>
                        ))}
                </div>
            )}
        </>
    );
}
