

import FooterButtonsItem from "./FooterButtonsItem";
export default function FooterButtons() {
    const items = [
        { id: "1", label: "حمایت مالی" },
        { id: "2", label: "تماس با ما" },
        { id: "3", label: "درباره ما" },
        { id: "4", label: "سوالات رایج" },
        { id: "5", label: "تبلیغات" },
    ];
    return (

        <div className="flex-1 flex md:justify-between justify-center items-center">
            <div></div>
            <div className="flex flex-wrap md:flex-col gap-[10px] md:max-w-[120px] max-w-[312px] w-full justify-center  md:justify-start">
                {/* لینک‌ها */}
                {items.map((item) => (
                    <FooterButtonsItem key={item.id} name={item.label}/>
                ))}
               
            </div>
        </div>
    )
}