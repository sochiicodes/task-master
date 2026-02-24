export type Priority = "low" | "medium" | "high"

export interface Todo{
    id: string
    text: string
    completed: boolean
    createdAt: string
    priority?: Priority
}

export type TaskFilter = "All" | "Active" | "Completed"
export type SortTask = "Latest" | "Oldest"