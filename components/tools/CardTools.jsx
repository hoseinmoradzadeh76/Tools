
import DateDay from "./dateDay"
import FinancialSupport from "./FinancialSupport"
import RelatedTools from "./RelatedTools"
import ToolTraining from "./ToolTraining"
import ViewsTools from "./ViewsTools"

export default function CardTools({ icon, name }) {
    return (
        <div className="flex flex-col gap-[20px]">
        <DateDay icon={icon} name={name}/>
       <RelatedTools/>
       <ViewsTools/>
       <FinancialSupport className="md:hidden flex"/>
       <ToolTraining/>
    
        </div>
    )
}