import { TaskFilter } from "../types/todo"

interface FilterProps{
    handleFilter: (filter: TaskFilter) => void
    filter: TaskFilter

}

export default function FilterBar({handleFilter, filter}: FilterProps){
    return(
        <div className="w-full flex justify-between ">
            <div className="flex gap-2">
                {
                    ["All", "Active", "Completed"].map((item) =>(
                        <p key={item} className="cursor-pointer" onClick={()=> handleFilter(filter)}>{filter}</p>
                    ))
                }
            </div>
            <div> <span className="text-gray-500 text-sm">Sort By:</span>
                {/* <select value=""  className="cursor-pointer">
                    <option value="" className="text-xs">Select</option>
                    <option value="latest">Latest</option>
                    <option value="oldest">Oldest</option>
                </select> */}
            </div>
        </div>
    )
}