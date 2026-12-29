
import { create } from 'zustand'
import type { Task, TaskStatus } from '../types/task'

interface TaskState {
  tasks: Task[]
  loaded: boolean
  setTasks: (tasks: Task[]) => void
  addTask: (task: Task) => void
  updateTask: (task: Task) => void
  deleteTask: (id: number) => void
  updateStatus: (id: number, status: TaskStatus) => void
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  loaded: false,

  setTasks: (tasks) => set({ tasks, loaded: true }),

  addTask: (task) =>
    set((state) => ({ tasks: [...state.tasks, task] })),

  updateTask: (updatedTask) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),

  updateStatus: (id, status) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, status } : task
      ),
    })),
}))
