export default function TodoStats(){
    return(
        <div className="flex gap-5">
            <StatBox icon="Icon">
                <div className="flex flex-col gap-2 border rounded">
                    <h1>Total Tasks</h1>
                    <p>20</p>
                </div>
            </StatBox>
            <StatBox icon="Icon">
                <div className="flex flex-col gap-2 p-4 border rounded">
                    <h1>Active</h1>
                    <p>8</p>
                </div>
            </StatBox>
            <StatBox icon="Icon">
                <div className="flex flex-col gap-2 p-4 border rounded">
                    <h1>Completed</h1>
                    <p>12</p>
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