export interface TaskErrors {
  title?: string
  description?: string
  dueDate?: string
}

export function validateTask(title: string, description: string, dueDate: string, originalDate?: string): TaskErrors {
  const errors: TaskErrors = {}
  const today = new Date().toLocaleDateString('en-CA')

  if (title.trim().length < 3) errors.title = 'Title needs at least 3 characters.'
  else if (title.trim().length > 60) errors.title = 'Title must be 60 characters or fewer.'
  if (description.length > 200) errors.description = 'Description must be 200 characters or fewer.'
  if (!dueDate) errors.dueDate = 'Choose a due date.'
  else if (dueDate < today && dueDate !== originalDate) errors.dueDate = 'Due date cannot be in the past.'

  return errors
}