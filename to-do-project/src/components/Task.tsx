import type { Task as TaskType } from '../types/Task'

interface TaskProps {
task: TaskType,
onComplete: (id: string) => void,
onDelete: (id: string) => void,
onUpdate:(task: TaskType) => void
}

function Task({ task, onComplete, onDelete, onUpdate }: TaskProps) {
  return (
    <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <p>
            Status:{task.completed ? 'Completed' : 'Not Completed'}
        </p>
        <button onClick={() => onComplete(task.id)}>Complete</button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
        <button onClick={() => onUpdate(task)}>Update</button>
    </div>
  )
}

export default Task