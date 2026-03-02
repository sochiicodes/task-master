
interface TodoStatProps {
    countTodos : {
        all: number,
        active: number,
        completed: number
    }
}

export default function TodoStats({countTodos}: TodoStatProps){
    return(
        <div className="flex gap-5 w-full ">
            <StatBox icon="Icon">
                <div className="px-2">
                    <h1>Total Tasks</h1>
                    <p>{countTodos.all}</p>
                </div>
            </StatBox>
            <StatBox icon="Icon">
                <div className="px-2">
                    <h1>Active</h1>
                    <p>{countTodos.active}</p>
                </div>
            </StatBox>
            <StatBox icon="Icon">
                <div className="px-2">
                    <h1>Completed</h1>
                    <p>{countTodos.completed}</p>
                </div>
            </StatBox>
            
        </div>
    )
}

interface StatBoxProps{
    icon: string
    children: React.ReactNode
}
export function StatBox({children, icon}: StatBoxProps){
    return(
        <div className="flex gap-4 border rounded px-2 w-full">
            <div>{icon}</div>
            {children}
        </div>
    )
}