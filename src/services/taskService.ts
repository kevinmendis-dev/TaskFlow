//The service fetches task information from the JSON file. It checks whether the request succeeds and returns the task array.
import type { Task } from '../types/task'

export async function getTasks(): Promise<Task[]> {
  const response = await fetch('/data/tasks.json')

  if (!response.ok) {
    throw new Error('Unable to load tasks')
  }

  const tasks: Task[] = await response.json()

  return tasks
}
