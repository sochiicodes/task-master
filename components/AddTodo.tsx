

interface AddToDo{
    AddTask: (e: React.FormEvent<HTMLFormElement>) => void
    inputText: string
    handlePriorityChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    value: string | undefined
    editing?: string | null
}



export default function AddTodo({
    AddTask, 
    inputText, 
    handleChange,
    handlePriorityChange, 
    value,
    editing
}: AddToDo){

    return(
        <div className="w-full">
            <form onSubmit={AddTask} className="space-x-4 flex ">
                <input
                    value={inputText}
                    onChange={handleChange}
                    placeholder="Type your Task"
                    className=" text-black border rounded p-2 w-full"
                />
                <select value={value} onChange={handlePriorityChange} className="border p-2 rounded"> 
                    <option value="">Select</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>
                <button
                    type="submit"
                    className="py-2 px-8 cursor-pointer bg-blue-900 text-white rounded"
                >{editing? "Update Task" : "Add"}</button>
            </form>
        </div>
    )
}