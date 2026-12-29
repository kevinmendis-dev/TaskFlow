//The service fetches task information from the JSON file. It checks whether the request succeeds and returns the task array.
import type { Task } from '../types/task'

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/tasks.json`)

  if (!response.ok) {
    throw new Error(`Failed to fetch tasks: ${response.status}`)
  }

  return response.json() as Promise<Task[]>
}

// Simulates the delay of a create, update or delete request
export function fakeRequest(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 300))
}