
interface TodoStatProps {
    countTodos : {
        all: number,
        active: number,
        completed: number
    }
}

export default function TodoStats({countTodos}: TodoStatProps){
    return(
        <div className="flex gap-5">
            <StatBox icon="Icon">
                <div className="flex flex-col gap-2 border rounded">
                    <h1>Total Tasks</h1>
                    <p>{countTodos.all}</p>
                </div>
            </StatBox>
            <StatBox icon="Icon">
                <div className="flex flex-col gap-2 p-4 border rounded">
                    <h1>Active</h1>
                    <p>{countTodos.active}</p>
                </div>
            </StatBox>
            <StatBox icon="Icon">
                <div className="flex flex-col gap-2 p-4 border rounded">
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
        <div className="flex gap-4">
            <div>{icon}</div>
            {children}
        </div>
    )
}