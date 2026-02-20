"use client"

import { useState } from "react";
import AddTodo from "../../components/AddTodo";
import { Todo } from "../../types/todo";


export default function Home() {
  const [inputText, setInputText] = useState("")
  const [todos, setTodos] =useState<Todo[]>([])
  const [priority, setPriority] = useState(null)

  const AddTask = (e: React.FormEvent) =>{
      e.preventDefault()
      setTodos({
          id: Date.now(),
          text: inputText,
          createdAt: Date.now(),
          priority: "low"
      })
      setInputText("")
  }

  const handleChange = (e: React.FormEvent) =>{
    setPriority(e.target.value)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans ">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16  sm:items-start">
        <AddTodo 
          AddTask={AddTask} 
          inputText={inputText}
          handleChange = {handleChange}
        />
      </main>
    </div>
  );
}
