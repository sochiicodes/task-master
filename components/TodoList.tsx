import TodoItem from "./TodoItem";
import { Todo } from '../types/todo'


interface TodoListProps{
    todos: Todo[],
    toggleComplete: (id: string) => void
    handleDelete: (id: string) => void
    handleEdit: (id: string) => void
}

export default function TodoList({todos,toggleComplete, handleDelete, handleEdit}: TodoListProps){ 

    return(
        <div className="w-full flex flex-col gap-4">
            {
                todos.map((todo)=>(
                    <TodoItem 
                        key={todo.id} 
                        todo={todo}
                        toggleComplete={toggleComplete}
                        handleDelete={handleDelete}
                        handleEdit={handleEdit}
                    />
                ))
            }
        </div>
    )
}