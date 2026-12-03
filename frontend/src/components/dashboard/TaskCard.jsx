import {
  CalendarDays,
  Check,
  Circle,
  Clock3,
  Pencil,
  Trash2,
} from 'lucide-react'

const taskStatuses = ['To Do', 'In Progress', 'Completed']

function getStatusClasses(status) {
  if (status === 'Completed') {
    return {
      icon: 'bg-emerald-50 text-emerald-700',
      select: 'bg-emerald-50 text-emerald-800',
    }
  }
  if (status === 'In Progress') {
    return {
      icon: 'bg-indigo-50 text-indigo-700',
      select: 'bg-indigo-50 text-indigo-800',
    }
  }
  return {
    icon: 'bg-amber-50 text-amber-700',
    select: 'bg-amber-50 text-amber-800',
  }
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
  showOwner = false,
  isBusy,
  onDelete,
  onEdit,
  onStatusChange,
}) {
  const statusClasses = getStatusClasses(task.status)

  return (
    <article className="flex min-h-[90px] flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:flex-row sm:items-center sm:gap-5 sm:px-[18px]">
      <div className="flex min-w-0 items-start gap-3">
        <span
          className={`mt-0.5 grid size-[31px] shrink-0 place-items-center rounded-lg ${statusClasses.icon} [&_svg]:size-4`}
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
        <div className="min-w-0">
          <h3 className="m-0 break-words text-[13px] font-semibold leading-5 text-slate-800">
            {task.title}
          </h3>
          {task.description && (
            <p className="mb-0 mt-1 break-words text-[11px] leading-[1.55] text-slate-500">
              {task.description}
            </p>
          )}
          <div className="mt-2 flex flex-wrap gap-3">
            {showOwner && (
              <span className="text-[10px] text-slate-400">
                Owner user #{task.userId}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
              <CalendarDays className="size-[13px]" aria-hidden="true" />
              {formatDueDate(task.dueDate)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-end gap-1.5 sm:justify-start">
        <label className="sr-only" htmlFor={`task-status-${task.id}`}>
          Status for {task.title}
        </label>
        <select
          id={`task-status-${task.id}`}
          className={`min-h-[31px] max-w-[130px] cursor-pointer rounded-lg border border-transparent py-0 pl-2.5 pr-7 text-[10px] font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-wait disabled:opacity-60 ${statusClasses.select}`}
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
          className="grid size-[33px] shrink-0 place-items-center rounded-lg border border-transparent text-slate-400 hover:border-indigo-100 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-50 [&_svg]:size-[15px]"
          type="button"
          aria-label={`Edit ${task.title}`}
          onClick={() => onEdit(task)}
          disabled={isBusy}
        >
          <Pencil aria-hidden="true" />
        </button>
        <button
          className="grid size-[33px] shrink-0 place-items-center rounded-lg border border-transparent text-slate-400 hover:border-rose-100 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-wait disabled:opacity-50 [&_svg]:size-[15px]"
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
