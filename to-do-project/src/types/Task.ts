export interface Task {
    id: string,
    title: string,
    description: string,
    completed: boolean,
}

// مانحتاجه في عملية الايضافه فقط
export type TaskInput = Pick<Task, 'title' | 'description'>

export type TaskUpdate = Partial<Pick<Task, 'title' | 'description' | 'completed'>>;