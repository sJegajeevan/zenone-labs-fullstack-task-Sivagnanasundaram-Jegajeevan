import { useState } from 'react'
import { CalendarDays, ChevronDown, FileText, ListChecks, X } from 'lucide-react'

const taskStatuses = ['To Do', 'In Progress', 'Completed']

function getTodayDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function isValidDate(value) {
  if (!value) {
    return true
  }

  const parsedDate = new Date(`${value}T00:00:00.000Z`)
  return (
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === value
  )
}

export default function TaskFormModal({
  task,
  error,
  isSaving,
  onClose,
  onSubmit,
}) {
  const [title, setTitle] = useState(task?.title || '')
  const [description, setDescription] = useState(task?.description || '')
  const [status, setStatus] = useState(task?.status || 'To Do')
  const [dueDate, setDueDate] = useState(task?.dueDate?.slice(0, 10) || '')
  const [validationError, setValidationError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim()) {
      setValidationError('Enter a title for this task.')
      return
    }
    if (!taskStatuses.includes(status)) {
      setValidationError('Choose a valid task status.')
      return
    }
    if (!isValidDate(dueDate)) {
      setValidationError('Enter a valid due date.')
      return
    }
    if (dueDate && dueDate < getTodayDate()) {
      setValidationError('Due date cannot be earlier than today.')
      return
    }

    setValidationError('')
    await onSubmit({
      title: title.trim(),
      description: description.trim() || null,
      status,
      dueDate: dueDate ? `${dueDate}T00:00:00.000Z` : null,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 grid overflow-y-auto place-items-center bg-slate-950/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSaving) {
          onClose()
        }
      }}
    >
      <section
        className="w-full max-w-[510px] rounded-2xl border border-white/60 bg-white p-5 shadow-[0_22px_65px_rgba(20,29,52,0.2)] sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[1.15px] text-indigo-600">
              {task ? 'Task details' : 'Get started'}
            </p>
            <h2 className="m-0 text-xl font-bold tracking-tight text-slate-800" id="task-modal-title">
              {task ? 'Edit task' : 'Create a task'}
            </h2>
          </div>
          <button
            className="grid size-[34px] shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-50 [&_svg]:size-[17px]"
            type="button"
            aria-label="Close task form"
            onClick={onClose}
            disabled={isSaving}
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
          <div className="grid min-w-0 gap-1.5">
            <label className="text-[11px] font-semibold text-slate-700" htmlFor="task-title">
              Title <span className="text-rose-600" aria-hidden="true">*</span>
            </label>
            <input
              className="h-10 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/10 aria-invalid:border-rose-500"
              autoFocus
              id="task-title"
              name="title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="What needs to get done?"
              maxLength={200}
              aria-invalid={Boolean(validationError && !title.trim())}
              required
            />
          </div>

          <div className="grid min-w-0 gap-1.5">
            <label className="text-[11px] font-semibold text-slate-700" htmlFor="task-description">
              Description
            </label>
            <div className="relative">
              <FileText className="pointer-events-none absolute left-3 top-3 size-4 text-slate-400" aria-hidden="true" />
              <textarea
                className="min-h-[91px] w-full min-w-0 resize-y rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs leading-5 text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/10"
                id="task-description"
                name="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Add a few details (optional)"
                rows={4}
                maxLength={2000}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="grid min-w-0 gap-1.5">
              <label className="text-[11px] font-semibold text-slate-700" htmlFor="task-status">
                Status
              </label>
              <div className="relative">
                <ListChecks className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <select
                  className="h-10 w-full min-w-0 appearance-none rounded-lg border border-slate-200 bg-white pl-9 pr-9 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/10"
                  id="task-status"
                  name="status"
                  value={status}
                  onChange={(event) => setStatus(event.target.value)}
                >
                  {taskStatuses.map((taskStatus) => (
                    <option key={taskStatus} value={taskStatus}>
                      {taskStatus}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </div>
            <div className="grid min-w-0 gap-1.5">
              <label className="text-[11px] font-semibold text-slate-700" htmlFor="task-due-date">
                Due date
              </label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  className="h-10 w-full min-w-0 rounded-lg border border-slate-200 bg-white pl-9 pr-2 text-xs text-slate-800 outline-none focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/10 aria-invalid:border-rose-500"
                  id="task-due-date"
                  name="dueDate"
                  type="date"
                  min={getTodayDate()}
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  aria-invalid={Boolean(
                    validationError &&
                    (!isValidDate(dueDate) || (dueDate && dueDate < getTodayDate())),
                  )}
                />
              </div>
            </div>
          </div>

          {(validationError || error) && (
            <p className="m-0 text-[11px] leading-5 text-rose-700" role="alert">
              {validationError || error}
            </p>
          )}

          <div className="mt-1 flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-50"
              type="button"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 disabled:cursor-wait disabled:opacity-60"
              type="submit"
              disabled={isSaving}
            >
              {isSaving ? 'Saving…' : task ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
