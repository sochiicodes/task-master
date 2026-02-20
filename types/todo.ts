export interface Todo{
    id: string
    text: string
    completed: boolean
    createArt: string
    priority?: "low" | "medium" | "high"
}