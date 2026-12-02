import { useCallback, useEffect, useMemo, useState } from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'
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
import '../components/dashboard/Dashboard.css'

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
    setIsModalOpen(true)
  }

  function openEditModal(task) {
    setEditingTask(task)
    setOperationError('')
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

    try {
      if (editingTask) {
        await updateTask(editingTask.id, taskData)
      } else {
        await createTask(taskData)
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
    setBusyTaskId(task.id)
    try {
      await deleteTask(task.id)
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
    setBusyTaskId(task.id)
    try {
      await updateTask(task.id, {
        title: task.title,
        description: task.description,
        status,
        dueDate: task.dueDate,
      })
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
    <div className="dashboard-shell">
      <DashboardSidebar
        activeSection={activeSection}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onLogout={handleLogout}
        onNavigate={setActiveSection}
      />

      <main className="dashboard-main">
        <div className="dashboard-content">
          <DashboardHeader
            onCreateTask={openCreateModal}
            onOpenMenu={() => setIsMobileMenuOpen(true)}
          />

          <section className="dashboard-overview" id="overview">
            <div className="overview-section-heading">
              <div>
                <p className="dashboard-eyebrow">At a glance</p>
                <h2>Task overview</h2>
              </div>
              <span className="overview-caption">Your progress, all in one place</span>
            </div>

            <div className="task-summary-grid">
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

          {(loadError || operationError) && (
            <div className="dashboard-error" role="alert">
              <AlertCircle aria-hidden="true" />
              <span>{operationError || loadError}</span>
              {loadError && !operationError && (
                <button
                  className="dashboard-error-retry"
                  type="button"
                  onClick={() => void fetchTasks({ blocking: !tasks.length })}
                >
                  <RefreshCw aria-hidden="true" />
                  Retry
                </button>
              )}
            </div>
          )}

          <TaskList
            tasks={visibleTasks}
            filter={filter}
            isLoading={isLoading}
            hasLoadError={Boolean(loadError && tasks.length === 0)}
            isRefreshing={isRefreshing}
            busyTaskId={busyTaskId}
            onCreateTask={openCreateModal}
            onDeleteTask={handleDeleteTask}
            onEditTask={openEditModal}
            onFilterChange={setFilter}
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
