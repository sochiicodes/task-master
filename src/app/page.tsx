"use client"

import { useState } from "react";
import AddTodo from "../../components/AddTodo";
import { Priority, Todo } from "../../types/todo";
import TodoList from "../../components/TodoList";


export default function Home() {
  const [inputText, setInputText] = useState("")
  const [todos, setTodos] =useState<Todo[]>([])
  const [priority, setPriority] = useState<Priority | undefined>(undefined)


  const AddTask = (e: React.FormEvent<HTMLFormElement>) =>{
      e.preventDefault()
      if(inputText.trim()){
        const newTodos: Todo = {
          id: Date.now().toString(),
          text: inputText,
          createdAt: new Date().toISOString(),
          priority: priority || "low",
          completed: false
        }
        setTodos(prev => [...prev, newTodos])
        setInputText("")
      }
      
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
    // alert("Changed Something")
    setInputText(e.target.value)
  }
  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) =>{
    // alert("Changed Something")
    setPriority(e.target.value as Priority)
  }
  const toggleComplete = (id: string) =>{
    setTodos(prev =>
      prev.map(todo => 
      todo.id === id? {...todo, completed: !todo.completed}: todo)
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans ">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16  sm:items-start">
        <AddTodo 
          AddTask={AddTask} 
          inputText={inputText}
          handleChange = {handleChange}
          handlePriorityChange= {handlePriorityChange}
          value={priority}
        />
        <TodoList todos={todos} toggleComplete={toggleComplete}/>
      </main>
    </div>
  );
}
