import {
  CalendarDays,
  Check,
  Circle,
  Clock3,
  Pencil,
  Trash2,
} from 'lucide-react'

const taskStatuses = ['To Do', 'In Progress', 'Completed']

function getStatusClass(status) {
  if (status === 'Completed') {
    return 'status-completed'
  }
  if (status === 'In Progress') {
    return 'status-in-progress'
  }
  return 'status-to-do'
}

function formatDueDate(dueDate) {
  if (!dueDate) {
    return 'No due date'
  }

  const date = new Date(dueDate)
  if (Number.isNaN(date.getTime())) {
    return 'Invalid due date'
  }

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export default function TaskCard({
  task,
  isBusy,
  onDelete,
  onEdit,
  onStatusChange,
}) {
  return (
    <article className="task-card">
      <div className="task-card-main">
        <span
          className={`task-status-mark ${getStatusClass(task.status)}`}
          aria-hidden="true"
        >
          {task.status === 'Completed' ? (
            <Check />
          ) : task.status === 'In Progress' ? (
            <Clock3 />
          ) : (
            <Circle />
          )}
        </span>
        <div className="task-card-content">
          <h3>{task.title}</h3>
          {task.description && <p>{task.description}</p>}
          <div className="task-card-meta">
            <span className="task-due-date">
              <CalendarDays aria-hidden="true" />
              {formatDueDate(task.dueDate)}
            </span>
          </div>
        </div>
      </div>

      <div className="task-card-actions">
        <label className="visually-hidden" htmlFor={`task-status-${task.id}`}>
          Status for {task.title}
        </label>
        <select
          id={`task-status-${task.id}`}
          className={`task-status-select ${getStatusClass(task.status)}`}
          value={task.status}
          onChange={(event) => onStatusChange(task, event.target.value)}
          disabled={isBusy}
        >
          {taskStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <button
          className="task-icon-button"
          type="button"
          aria-label={`Edit ${task.title}`}
          onClick={() => onEdit(task)}
          disabled={isBusy}
        >
          <Pencil aria-hidden="true" />
        </button>
        <button
          className="task-icon-button task-delete-button"
          type="button"
          aria-label={`Delete ${task.title}`}
          onClick={() => onDelete(task)}
          disabled={isBusy}
        >
          <Trash2 aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
