
import { useEffect, useState } from 'react'
import { getTasks } from '../services/taskService'
import type { Task } from '../types/task'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks()
        setTasks(data)
      } catch {
        setError('Unable to load tasks. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  return { tasks, loading, error }
}
