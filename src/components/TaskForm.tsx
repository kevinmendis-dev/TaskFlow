import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Task, TaskPriority } from '../types/task'
import { validateTask } from '../utils/validateTask'
import Button from './Button'

interface TaskFormProps {
  task?: Task
  onSave: (task: Task) => void
  onCancel: () => void
}

export default function TaskForm({ task, onSave, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'Medium')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '')

  const [touched, setTouched] = useState(false)
  const errors = validateTask(title, description, dueDate, task?.dueDate)
  const invalid = Object.keys(errors).length > 0

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (invalid) return

    onSave({
      id: task?.id ?? Date.now(),
      status: task?.status ?? 'Pending',
      createdAt: task?.createdAt ?? new Date().toLocaleDateString('en-CA'),
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
    })
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} onBlur={() => setTouched(true)} noValidate>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} aria-invalid={touched && !!errors.title} />
      </label>
      {touched && errors.title && <p className="error" role="alert">{errors.title}</p>}
      <label>
        Description
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      {errors.description && <p className="error" role="alert">{errors.description}</p>}
      <label>
        Priority
        <select value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>
      <label>
        Due date
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} aria-invalid={touched && !!errors.dueDate} />
      </label>
      {touched && errors.dueDate && <p className="error" role="alert">{errors.dueDate}</p>}
      <Button type="submit" disabled={invalid}>{task ? 'Save changes' : 'Add task'}</Button>
      {task && (
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      )}
    </form>
  )
}