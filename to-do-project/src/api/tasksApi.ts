import type { Task, TaskInput, TaskUpdate } from '../types/Task'

let tasks: Task[] = [
    {
        id: '1',
        title: 'Task 1',
        description: 'Description for Task 1',
        completed: false,
    },
    {
        id: '2',
        title: 'Task 2',
        description: 'Description for Task 2',
        completed: true,
    },
    {
        id: '3',
        title: 'Task 3',
        description: 'Description for Task 3',
        completed: false,
    }
]

// دالة لمحاكاة التأخير
const dely = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms))


export const getTasks = async (): Promise<Task[]> => {
    await dely(500)
    return [...tasks]
}

export const addTask = async (data: TaskInput): Promise<Task> => {
    await dely(500)

    const newTask: Task = {
        id: crypto.randomUUID(), //افضل طريقة وجدتها حاليا لصرف id مميز احسن من n+1
        title: data.title,
        description: data.description,
        completed: false
    }

    tasks = [...tasks, newTask]
    return newTask
}

//---------------------------------------
export const updateTask = async (id: string, data: TaskUpdate): Promise<Task> => {

    const findTask = tasks.find((task) => task.id === id)

    if (!findTask) {
        throw new Error('Task not found')
    }

    const updatedTask: Task = {
        ...findTask,
        ...data
    }

    tasks = tasks.map((task) =>
    (task.id === id ? updatedTask : task))

    return updatedTask
}
//---------------------------------------

export const deleteTask = async (id: string): Promise<void> => {

    //لتحقق اذا كان موجود او لا فقط ليس جلب
    const taskExists = tasks.some((task) => task.id === id)

    if (!taskExists) {
        throw new Error('Task not found')
    }

    tasks = tasks.filter((task) => task.id !== id)
}