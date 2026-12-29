import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from './Button'
import type { Task } from '../types/task'

interface Props {
  task: Task
  onDelete: (id: number) => void
  onEdit: (task: Task) => void
  onStatusChange: (id: number, status: Task['status']) => void
}

export default function TaskCard({
  task,
  onDelete,
  onEdit,
  onStatusChange,
}: Props) {
  const [confirming, setConfirming] = useState(false)

  return (
    <article className="task-card">
      <div className="task-card-heading">
        <h3><Link to={`/tasks/${task.id}`}>{task.title}</Link></h3>
      </div>

      <p>{task.description}</p>
      <p>Priority: {task.priority}</p>

      <p>Due: {task.dueDate}</p>

      <label>
        Change status
        <select
          value={task.status}
          onChange={(event) =>
            onStatusChange(task.id, event.target.value as Task['status'])
          }
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </label>

      <div className="actions">
        {confirming ? (
          <>
            <span role="alert">Delete this task?</span>
            <Button variant="danger" onClick={() => onDelete(task.id)}>Yes, delete</Button>
            <Button variant="secondary" onClick={() => setConfirming(false)}>Cancel</Button>
          </>
        ) : (
          <>
            <Button variant="secondary" onClick={() => onEdit(task)}>Edit</Button>
            <Button variant="danger" onClick={() => setConfirming(true)}>Delete</Button>
          </>
        )}
      </div>
    </article>
  )
}