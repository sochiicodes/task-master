"use client"

import { useMemo, useState } from "react";
import AddTodo from "../../components/AddTodo";
import { Priority, SortTask, TaskFilter, Todo } from "../../types/todo";
import TodoList from "../../components/TodoList";
import FilterBar from "../../components/FilterBar";
import TodoStats from "../../components/TodoStats";


export default function Home() {
  const [inputText, setInputText] = useState("")
  const [todos, setTodos] =useState<Todo[]>([])
  const [priority, setPriority] = useState<Priority | undefined>(undefined)
  const [editingId, setEditingId] = useState<string | null>(null)

  const [sort, setSort] = useState<SortTask | null>(null)
  const [filter, setFilter] = useState<TaskFilter | "All" >("All")
  const [searchTerm, setSearchTerm] = useState<string>("")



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
  const handleFilter = (filter: TaskFilter)=>{
    setFilter(filter)
  }

  const filteredTodos= useMemo(() =>{
      let result = [...todos]

        result = result.filter((todo) =>{
        const matchesFilter =  
        filter === "All" 
        ? true
        : filter === "Active" 
        ? !todo.completed
        : todo.completed

        const matchesSearch = todo.text.toLowerCase().includes(searchTerm.toLowerCase())

        return matchesFilter && matchesSearch
      })

      if(sort === "Latest"){
        result.sort((a,b)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      }else if(sort === "Oldest"){
        result.sort((a,b)=> new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      }

      return result
  }, [todos, filter, sort, searchTerm])

  const countTodos = useMemo(() =>{
    return todos.reduce((acc, todo)=>{
      acc.all += 1

      if(todo.completed){
        acc.completed += 1
      }else{
        acc.active += 1
      }

      return acc
    }, {all: 0, active: 0, completed: 0})
  },[todos])

  const handleSort =(e: React.ChangeEvent<HTMLSelectElement>)=>{
    setSort(e.target.value as SortTask)
  }
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
    setSearchTerm(e.target.value as string)
  }

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) =>{
    e.preventDefault()
    if(!searchTerm.trim()) return
  }

  return (
    <div className="flex min-h-screen  justify-center bg-zinc-50 font-sans ">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16  sm:items-start">
        <TodoStats countTodos={countTodos}/>

        <AddTodo 
          AddTask={AddTask} 
          inputText={inputText}
          handleChange = {handleChange}
          handlePriorityChange= {handlePriorityChange}
          value={priority}
          editing={editingId}
        />
        <FilterBar
          handleFilter={handleFilter}
          filter={filter}
          handleSort={handleSort}
          sort={sort}
          handleSearch={handleSearch}
          searchTerm={searchTerm}
          handleSearchChange={handleSearchChange}
        />
        <TodoList 
          todos={filteredTodos} 
          toggleComplete={toggleComplete}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
      </main>
    </div>
  );
}
