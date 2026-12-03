
import { useState } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from "./api/tasksApi";

import type { Task, TaskInput } from "./types/Task";

import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

export default function App() {
  // الوصول إلى Query Client
  const queryClient = useQueryClient();

  // حالات الواجهة المحلية
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showAddForm, setShowAddForm] = useState(true);

  // =================================
  // 1. GET TASKS
  // =================================

  const {
    data: tasks = [],
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  // =================================
  // 2. ADD TASK
  // =================================

  const addMutation = useMutation({
    mutationFn: addTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      setShowAddForm(false);
    },
  });

  // =================================
  // 3. UPDATE TASK
  // =================================

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Pick<Task, "title" | "description" | "completed">>;
    }) => updateTask(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      setEditingTask(null);
    },
  });

  // =================================
  // 4. DELETE TASK
  // =================================

  const deleteMutation = useMutation({
    mutationFn: deleteTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });
    },
  });

  // =================================
  // EVENT HANDLERS
  // =================================

  // استقبال بيانات النموذج وتحديد الإضافة أو التعديل
  const handleFormSubmit = (data: TaskInput) => {
    if (editingTask) {
      updateMutation.mutate({
        id: editingTask.id,
        data,
      });
    } else {
      addMutation.mutate(data);
    }
  };

  // تغيير حالة المهمة
  const handleComplete = (id: string) => {
    const task = tasks.find((task) => task.id === id);

    if (!task) return;

    updateMutation.mutate({
      id,
      data: {
        completed: !task.completed,
      },
    });
  };

  // حذف مهمة
  const handleDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  // اختيار مهمة للتعديل
  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowAddForm(false);
  };

  // إلغاء التعديل
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // =================================
  // UI STATES
  // =================================

  if (isPending) {
    return <p>Loading Tasks...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  const mutationError =
    addMutation.error ||
    updateMutation.error ||
    deleteMutation.error;

  const isMutationPending =
    addMutation.isPending ||
    updateMutation.isPending;

  return (
    <main>
      <h1>Todo Application</h1>

      {/* عرض أخطاء عمليات الإضافة والتعديل والحذف */}
      {mutationError && (
        <p role="alert">
          Error: {mutationError.message}
        </p>
      )}

      {/* زر إظهار نموذج الإضافة */}
      {!showAddForm && !editingTask && (
        <button onClick={() => setShowAddForm(true)}>
          Add New Task
        </button>
      )}

      {/* نموذج الإضافة أو التعديل */}
      {(showAddForm || editingTask) && (
        <TaskForm
          key={editingTask?.id ?? "new"}
          newTask={editingTask}
          onSubmit={handleFormSubmit}
          onCancel={
            editingTask
              ? handleCancelEdit
              : () => setShowAddForm(false)
          }
          isPending={isMutationPending}
        />
      )}

      <hr />

      <h2>Tasks List</h2>

      <TaskList
        tasks={tasks}
        onComplete={handleComplete}
        onDelete={handleDelete}
        onUpdate={handleEdit}
      />
    </main>
  );
}
