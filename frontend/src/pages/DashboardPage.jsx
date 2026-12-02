import { useCallback, useEffect, useMemo, useState } from 'react'
import { AlertCircle, CheckCircle2, RefreshCw, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from '../api/taskApi'
import { getApiErrorMessage } from '../api/getApiErrorMessage'
import { setAuthToken } from '../api/apiClient'
import DashboardHeader from '../components/dashboard/DashboardHeader'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import TaskFormModal from '../components/dashboard/TaskFormModal'
import TaskList from '../components/dashboard/TaskList'
import TaskSummaryCard from '../components/dashboard/TaskSummaryCard'

const taskStatuses = ['To Do', 'In Progress', 'Completed']

export default function DashboardPage() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('All')
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [operationError, setOperationError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [busyTaskId, setBusyTaskId] = useState(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const fetchTasks = useCallback(async ({ signal, blocking = false } = {}) => {
    if (blocking) {
      setIsLoading(true)
    } else {
      setIsRefreshing(true)
    }
    setLoadError('')

    try {
      const response = await getTasks(signal)
      if (!Array.isArray(response)) {
        throw new Error('The task service returned an unexpected response.')
      }
      setTasks(response)
    } catch (error) {
      if (signal?.aborted || error.code === 'ERR_CANCELED') {
        return
      }
      setLoadError(
        getApiErrorMessage(error, 'Could not load your tasks. Please try again.'),
      )
    } finally {
      if (!signal?.aborted) {
        if (blocking) {
          setIsLoading(false)
        } else {
          setIsRefreshing(false)
        }
      }
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    void fetchTasks({ signal: controller.signal, blocking: true })
    return () => controller.abort()
  }, [fetchTasks])

  const summary = useMemo(
    () => ({
      total: tasks.length,
      todo: tasks.filter((task) => task.status === 'To Do').length,
      inProgress: tasks.filter((task) => task.status === 'In Progress').length,
      completed: tasks.filter((task) => task.status === 'Completed').length,
    }),
    [tasks],
  )

  const visibleTasks = useMemo(
    () =>
      filter === 'All'
        ? tasks
        : tasks.filter((task) => task.status === filter),
    [filter, tasks],
  )

  function handleLogout() {
    setAuthToken(null)
    navigate('/login', { replace: true })
  }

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
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <DashboardSidebar
        activeSection={activeSection}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onLogout={handleLogout}
        onNavigate={setActiveSection}
      />

      <main className="min-h-screen lg:pl-64">
        <div className="mx-auto w-full max-w-[1370px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <DashboardHeader
            onCreateTask={openCreateModal}
            onOpenMenu={() => setIsMobileMenuOpen(true)}
          />

          <section className="scroll-mt-6" id="overview">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[1.15px] text-slate-500">
                  At a glance
                </p>
                <h2 className="m-0 text-lg font-bold tracking-tight text-slate-800">
                  Task overview
                </h2>
              </div>
              <span className="hidden pb-0.5 text-xs text-slate-400 sm:inline">
                Your progress, all in one place
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <TaskSummaryCard
                label="Total tasks"
                value={summary.total}
                variant="total"
              />
              <TaskSummaryCard label="To Do" value={summary.todo} variant="todo" />
              <TaskSummaryCard
                label="In Progress"
                value={summary.inProgress}
                variant="inProgress"
              />
              <TaskSummaryCard
                label="Completed"
                value={summary.completed}
                variant="completed"
              />
            </div>
          </section>

          {operationError && !isModalOpen && (
            <div
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-800"
              role="alert"
            >
              <AlertCircle className="mt-0.5 size-[18px] shrink-0" aria-hidden="true" />
              <span className="flex-1">{operationError}</span>
            </div>
          )}
          {loadError && tasks.length > 0 && (
            <div
              className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-800"
              role="alert"
            >
              <AlertCircle className="size-[18px] shrink-0" aria-hidden="true" />
              <span className="flex-1">{loadError}</span>
              <button
                className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
                type="button"
                onClick={() => void fetchTasks()}
              >
                <RefreshCw className="size-3.5" aria-hidden="true" />
                Retry
              </button>
            </div>
          )}
          {successMessage && (
            <div
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-5 text-emerald-800"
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
            isLoading={isLoading}
            hasLoadError={Boolean(loadError && tasks.length === 0)}
            errorMessage={loadError}
            isRefreshing={isRefreshing}
            busyTaskId={busyTaskId}
            onCreateTask={openCreateModal}
            onDeleteTask={handleDeleteTask}
            onEditTask={openEditModal}
            onFilterChange={setFilter}
            onRetry={() => void fetchTasks({ blocking: !tasks.length })}
            onStatusChange={handleStatusChange}
          />
        </div>
      </main>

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
    </div>
  )
}
