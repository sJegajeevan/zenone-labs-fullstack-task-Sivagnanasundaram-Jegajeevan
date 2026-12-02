import { useState } from 'react'
import { CalendarDays, FileText, ListChecks, X } from 'lucide-react'

const taskStatuses = ['To Do', 'In Progress', 'Completed']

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
      className="task-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSaving) {
          onClose()
        }
      }}
    >
      <section
        className="task-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
      >
        <div className="task-modal-header">
          <div>
            <p className="dashboard-eyebrow">{task ? 'Task details' : 'Get started'}</p>
            <h2 id="task-modal-title">{task ? 'Edit task' : 'Create a task'}</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            aria-label="Close task form"
            onClick={onClose}
            disabled={isSaving}
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit} noValidate>
          <div className="task-form-field">
            <label htmlFor="task-title">Title <span aria-hidden="true">*</span></label>
            <input
              autoFocus
              id="task-title"
              name="title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="What needs to get done?"
              maxLength={200}
              aria-invalid={Boolean(validationError && !title.trim())}
            />
          </div>

          <div className="task-form-field">
            <label htmlFor="task-description">Description</label>
            <div className="task-textarea-wrap">
              <FileText aria-hidden="true" />
              <textarea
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

          <div className="task-form-row">
            <div className="task-form-field">
              <label htmlFor="task-status">Status</label>
              <div className="task-select-wrap">
                <ListChecks aria-hidden="true" />
                <select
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
              </div>
            </div>
            <div className="task-form-field">
              <label htmlFor="task-due-date">Due date</label>
              <div className="task-date-wrap">
                <CalendarDays aria-hidden="true" />
                <input
                  id="task-due-date"
                  name="dueDate"
                  type="date"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  aria-invalid={Boolean(validationError && !isValidDate(dueDate))}
                />
              </div>
            </div>
          </div>

          {(validationError || error) && (
            <p className="task-form-error" role="alert">
              {validationError || error}
            </p>
          )}

          <div className="task-form-actions">
            <button
              className="dashboard-secondary-button"
              type="button"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              className="dashboard-primary-button"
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
