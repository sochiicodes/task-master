"use client"

import { Todo } from '../types/todo'

interface TodoProps{
    todo: Todo
    toggleComplete: (id: string) => void
}
export default function TodoItem({todo, toggleComplete}: TodoProps){
    
    return(
        <div className="flex justify-between w-full">
            <div className="flex gap-5">
                <input
                    type="checkbox"
                    className="border w-5"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                />
                <div>
                    <h1 className={`${todo.completed? "line-through text-gray-400" : ""}`}>
                    {
                        todo.text.charAt(0).toUpperCase() + todo.text.slice(1)
                    }
                    </h1>
                    <p className="text-xs text-gray-500"> {new Date(todo.createdAt).toLocaleDateString()} </p>
                </div>
            </div>
            <div> 
                {
                todo.priority?
                todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1): ""
                }
            </div>
        </div>
    )
}