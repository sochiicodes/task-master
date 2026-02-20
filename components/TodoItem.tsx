"use client"

import { Todo } from '../types/todo'

interface TodoProps{
    todo: Todo
}
export default function TodoItem({todo}: TodoProps){
    
    return(
        <div>
            <div>
                <input
                    type="checkbox"
                    className="border"
                />
                <div>
                    <h1>{todo.text}</h1>
                    <p> {todo.createdAt} </p>
                </div>
            </div>
            <div> {todo.priority}</div>
        </div>
    )
}