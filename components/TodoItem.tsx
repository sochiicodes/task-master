"use client"

import { Todo } from '../types/todo'

interface TodoProps{
    todo: Todo
    toggleComplete: (id: string) => void
}
export default function TodoItem({todo, toggleComplete}: TodoProps){
    
    return(
        <div>
            <div>
                <input
                    type="checkbox"
                    className="border"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                />
                <div>
                    <h1 className={`${todo.completed? "line-through text-gray-400" : ""}`}>{todo.text}</h1>
                    <p> {new Date(todo.createdAt).toLocaleDateString()} </p>
                </div>
            </div>
            <div> {todo.priority}</div>
        </div>
    )
}