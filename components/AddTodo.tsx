"use client"

import { useState } from "react"
import { Todo } from '../types/todo'

interface AddToDo{
    AddTask: () =>{}
    inputText: string
    handleChange: () =>{}
}



export default function AddTodo({AddTask, inputText, handleChange}: AddToDo){

    return(
        <div>
            <form onSubmit={AddTask} className="space-x-4">
                <input
                    value={inputText}
                    placeholder="Type your Task"
                    className=" text-black border rounded p-2"
                />
                <select onChange={handleChange} className="border p-2 rounded"> 
                    <option value="">Select</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>
                <button
                    type="submit"
                    className="py-2 px-4 cursor-pointer bg-blue-900 text-white rounded"
                >Add</button>
            </form>
        </div>
    )
}