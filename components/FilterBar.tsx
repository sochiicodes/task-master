import { SortTask, TaskFilter } from "../types/todo"

interface FilterProps{
    handleFilter: (filter: TaskFilter) => void
    filter: TaskFilter
    handleSort: (e: React.ChangeEvent<HTMLSelectElement>) => void
    sort: SortTask | null
    handleSearch: (e: React.FormEvent<HTMLFormElement>) => void
    searchTerm: string
    handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function FilterBar({
    handleFilter, 
    filter, 
    handleSort, 
    sort, 
    handleSearch, 
    searchTerm, 
    handleSearchChange
}: FilterProps){
    return(
        <div className="w-full flex justify-between ">
            <div className="flex gap-2">
                {
                    (["All", "Active", "Completed"] as TaskFilter[]).map((item) =>(
                        <p key={item} className={`${filter === item? "font-bold" : ""} cursor-pointer`} onClick={()=> handleFilter(item)}>{item}</p>
                    ))
                }
            </div>
            <form onSubmit={handleSearch} className="border p-1 rounded">
                <input
                    placeholder="Search Task"
                    type="text"
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
                <button type="submit" className="cursor-pointer">🔍</button>
            </form>
            <div> <span className="text-gray-500 text-sm">Sort By:</span>
                <select value={sort ?? ""}  className="cursor-pointer" onChange={handleSort}>
                    {
                        (["Latest", "Oldest"]).map((item)=>(
                            <option value={item} key={item}>{item}</option>
                        ))
                    }
                </select>
            </div>
        </div>
    )
}