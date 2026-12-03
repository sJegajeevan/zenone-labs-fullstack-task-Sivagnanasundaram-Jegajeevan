import { useMemo, useState } from 'react'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'
import {
  createTask,
  deleteTask,
  updateTask,
} from '../api/taskApi'
import { getApiErrorMessage } from '../api/getApiErrorMessage'
import TaskFormModal from '../components/dashboard/TaskFormModal'
import TaskList from '../components/dashboard/TaskList'
import WorkspaceLayout from '../components/dashboard/WorkspaceLayout'
import useTasks from '../hooks/useTasks'

const taskStatuses = ['To Do', 'In Progress', 'Completed']

export default function MyTasksPage() {
  const {
    tasks,
    isLoading,
    isRefreshing,
    loadError,
    fetchTasks,
  } = useTasks()
  const [filter, setFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [operationError, setOperationError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [busyTaskId, setBusyTaskId] = useState(null)

  const visibleTasks = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase()
    return tasks.filter(
      (task) =>
        (filter === 'All' || task.status === filter) &&
        task.title.toLocaleLowerCase().includes(normalizedSearch),
    )
  }, [filter, searchTerm, tasks])

  function openCreateModal() {
    setEditingTask(null)
    setOperationError('')
    setSuccessMessage('')
    setIsModalOpen(true)
  }

  function openEditModal(task) {
    setEditingTask(task)
    setOperationError('')
    setSuccessMessage('')
    setIsModalOpen(true)
  }

  function closeModal() {
    if (!isSaving) {
      setIsModalOpen(false)
      setEditingTask(null)
      setOperationError('')
    }
  }

  async function handleSaveTask(taskData) {
    setIsSaving(true)
    setOperationError('')
    setSuccessMessage('')

    try {
      if (editingTask) {
        await updateTask(editingTask.id, taskData)
        setSuccessMessage('Task updated successfully.')
      } else {
        await createTask(taskData)
        setSuccessMessage('Task created successfully.')
      }
      setIsModalOpen(false)
      setEditingTask(null)
      await fetchTasks()
    } catch (error) {
      setOperationError(
        getApiErrorMessage(error, 'Could not save this task. Please try again.'),
      )
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDeleteTask(task) {
    const confirmed = window.confirm(
      `Delete "${task.title}"? This action cannot be undone.`,
    )
    if (!confirmed) {
      return
    }

    setOperationError('')
    setSuccessMessage('')
    setBusyTaskId(task.id)
    try {
      await deleteTask(task.id)
      setSuccessMessage('Task deleted successfully.')
      await fetchTasks()
    } catch (error) {
      setOperationError(
        getApiErrorMessage(error, 'Could not delete this task. Please try again.'),
      )
    } finally {
      setBusyTaskId(null)
    }
  }

  async function handleStatusChange(task, status) {
    if (!taskStatuses.includes(status)) {
      return
    }

    setOperationError('')
    setSuccessMessage('')
    setBusyTaskId(task.id)
    try {
      await updateTask(task.id, {
        title: task.title,
        description: task.description,
        status,
        dueDate: task.dueDate,
      })
      setSuccessMessage('Task status updated successfully.')
      await fetchTasks()
    } catch (error) {
      setOperationError(
        getApiErrorMessage(error, 'Could not update the task status. Please try again.'),
      )
    } finally {
      setBusyTaskId(null)
    }
  }

  return (
    <WorkspaceLayout
      title="My Tasks"
      description="Search, organize, and keep every task moving forward."
      onCreateTask={openCreateModal}
    >
      {operationError && !isModalOpen && (
        <div
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-800"
          role="alert"
        >
          <AlertCircle className="mt-0.5 size-[18px] shrink-0" aria-hidden="true" />
          <span className="flex-1">{operationError}</span>
        </div>
      )}
      {loadError && tasks.length > 0 && (
        <div
          className="mb-5 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-800"
          role="alert"
        >
          <AlertCircle className="size-[18px] shrink-0" aria-hidden="true" />
          <span className="flex-1">{loadError}</span>
          <button
            className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            type="button"
            onClick={() => void fetchTasks()}
          >
            Retry
          </button>
        </div>
      )}
      {successMessage && (
        <div
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-5 text-emerald-800"
          role="status"
        >
          <CheckCircle2 className="mt-0.5 size-[18px] shrink-0" aria-hidden="true" />
          <span className="flex-1">{successMessage}</span>
          <button
            className="grid size-7 shrink-0 place-items-center rounded-md text-emerald-700 hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            type="button"
            aria-label="Dismiss success message"
            onClick={() => setSuccessMessage('')}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <TaskList
        tasks={visibleTasks}
        filter={filter}
        searchTerm={searchTerm}
        isLoading={isLoading}
        hasLoadError={Boolean(loadError && tasks.length === 0)}
        errorMessage={loadError}
        isRefreshing={isRefreshing}
        busyTaskId={busyTaskId}
        onCreateTask={openCreateModal}
        onDeleteTask={handleDeleteTask}
        onEditTask={openEditModal}
        onFilterChange={setFilter}
        onSearchChange={setSearchTerm}
        onRetry={() => void fetchTasks({ blocking: !tasks.length })}
        onStatusChange={handleStatusChange}
      />

      {isModalOpen && (
        <TaskFormModal
          key={editingTask?.id ?? 'new-task'}
          task={editingTask}
          error={operationError}
          isSaving={isSaving}
          onClose={closeModal}
          onSubmit={handleSaveTask}
        />
      )}
    </WorkspaceLayout>
  )
}
