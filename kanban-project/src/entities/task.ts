export type TaskStatus = "todo" | "doing" | "done"
export type TasktPriority = "low" | "mediu" | "high"
export interface Task  {
    id: number
    title: string
    description: string
    status: TaskStatus
    priority: TasktPriority
}