import type { Task as TaskType } from '../types/Task'
import Task from './Task'

interface TaskListProps {
    tasks: TaskType[],
    onComplete: (id: string) => void,
    onDelete: (id: string) => void,
    onUpdate: (task: TaskType) => void
}

function TaskList({ tasks, onComplete, onDelete, onUpdate }: TaskListProps) {

    if (tasks.length === 0) {
        return (
            <div>No tasks available</div>
        )
    }

    return (
        <div>
            {tasks.map((task) =>(
                <Task 
                key={task.id}
                task={task} 
                onComplete={onComplete} 
                onDelete={onDelete} 
                onUpdate={onUpdate}
                ></Task>
            ))}
        </div>
    )
}

export default TaskList