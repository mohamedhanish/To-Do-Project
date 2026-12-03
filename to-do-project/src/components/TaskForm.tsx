import type { Task as TaskType, TaskInput } from '../types/Task'
import { useEffect, useState } from 'react'



interface TaskFormProps {
    newTask?: TaskType | null,
    onSubmit: (data: TaskInput) => void,
    onCancel: () => void,
    isPending: boolean
}

function TaskForm({ newTask, onSubmit, onCancel, isPending }: TaskFormProps) {

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    // ال؟؟ معناها اذا كانت القيمه التي على اليسار فارغه استخدم التي على اليمين طبعا null او undfine
    useEffect(() => {
        setTitle(newTask?.title ?? '')
        setDescription(newTask?.description ?? '')
    }, [newTask])

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!title.trim()) return;

        onSubmit({
            title: title.trim(),
            description: description.trim()
        })
    }

    const isUpdate = Boolean(newTask)

    return (
        <form onSubmit={handleSubmit}>
            <h2>{isUpdate ? 'Update Task' : 'Add Task'}</h2>

            <div>
                <label>Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder='Enter task title'
                    required
                />
            </div>
            <div>
                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder='Enter task description'
                />
            </div>
            <button type='submit' disabled={isPending}>
                {isPending ? "Saving..." : isUpdate ? "Update" : "Add"}
            </button>
            {isUpdate && (
                <button type='button' onClick={onCancel}>
                    Cancel
                </button>
            )}
        </form>
    )
}

export default TaskForm