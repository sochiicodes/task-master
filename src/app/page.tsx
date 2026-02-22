"use client"

import { useState } from "react";
import AddTodo from "../../components/AddTodo";
import { Priority, Todo } from "../../types/todo";
import TodoList from "../../components/TodoList";


export default function Home() {
  const [inputText, setInputText] = useState("")
  const [todos, setTodos] =useState<Todo[]>([])
  const [priority, setPriority] = useState<Priority | undefined>(undefined)
  const [editingId, setEditingId] = useState<string | null>(null)


  const AddTask = (e: React.FormEvent<HTMLFormElement>) =>{
      e.preventDefault()
      if(!inputText.trim()) return 

      if(editingId){
        setTodos(prev => prev.map((todo) =>(
          todo.id === editingId?
          {...todo, text: inputText, priority: priority || "low"}:
          todo
        )))
        setEditingId(null)
      }else{

        const newTodos: Todo = {
          id: Date.now().toString(),
          text: inputText,
          createdAt: new Date().toISOString(),
          priority: priority || "low",
          completed: false
        }
        setTodos(prev => [...prev, newTodos])
      }
      setInputText("")
      setPriority(undefined)
      
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
    setInputText(e.target.value)
  }
  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) =>{
    setPriority(e.target.value as Priority)
  }
  const toggleComplete = (id: string) =>{
    setTodos(prev =>
      prev.map(todo => 
      todo.id === id? {...todo, completed: !todo.completed}: todo)
    )
  }
  const handleDelete = (id: string) =>{
    setTodos(prev => prev.filter(todo => todo.id !==id))
  }
  const handleEdit = (id: string) =>{
    const todoToEdit = todos.find((todo) => todo.id === id)
    if(!todoToEdit) return
    setInputText(todoToEdit.text)
    setEditingId(id)
    setPriority(todoToEdit.priority)
  }

  return (
    <div className="flex min-h-screen  justify-center bg-zinc-50 font-sans ">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16  sm:items-start">
        <AddTodo 
          AddTask={AddTask} 
          inputText={inputText}
          handleChange = {handleChange}
          handlePriorityChange= {handlePriorityChange}
          value={priority}
          editing={editingId}
        />
        <TodoList 
          todos={todos} 
          toggleComplete={toggleComplete}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
      </main>
    </div>
  );
}
