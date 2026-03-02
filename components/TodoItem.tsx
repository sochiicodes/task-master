"use client"

import { Todo } from '../types/todo'

interface TodoProps{
    todo: Todo
    toggleComplete: (id: string) => void
    handleDelete: (id: string) => void
    handleEdit: (id: string) => void
}
export default function TodoItem({todo, toggleComplete, handleDelete, handleEdit}: TodoProps){
    
    return(
        <div className="flex justify-between w-full">
            <div className="flex items-center gap-5">
                <input
                    type="checkbox"
                    className="border w-5 cursor-pointer"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                />
                <div className="pr-4">
                    <h1 className={`${todo.completed? "line-through text-gray-400" : ""}`}>
                        {todo.text.charAt(0).toUpperCase() + todo.text.slice(1)}
                    </h1>
                    <p className="text-xs text-gray-500"> {new Date(todo.createdAt).toLocaleDateString()} </p>
                </div>
            </div>
            <div className="flex gap-6 items-center"> 
                <div className="bg-blue-100 rounded py-1 px-2">
                    {
                    todo.priority?
                    todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1): ""
                    }
                </div>
                {/* Actions */}
                <div className="flex gap-2">
                    <div className="cursor-pointer" onClick={()=> handleEdit(todo.id)}>🖊️</div>
                    <div className="cursor-pointer" onClick={()=> handleDelete(todo.id)}>🗑️</div>
                </div>
            </div>
        </div>
    )
}