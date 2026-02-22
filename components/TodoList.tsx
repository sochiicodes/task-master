import TodoItem from "./TodoItem";
import { Todo } from '../types/todo'


interface TodoListProps{
    todos: Todo[],
    toggleComplete: (id: string) => void
}

export default function TodoList({todos,toggleComplete}: TodoListProps){ 

    return(
        <div className="w-full">
            {
                todos.map((todo)=>(
                    <TodoItem 
                        key={todo.id} 
                        todo={todo}
                        toggleComplete={toggleComplete}
                    />
                ))
            }
        </div>
    )
}