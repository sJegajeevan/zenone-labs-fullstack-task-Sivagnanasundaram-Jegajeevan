import { useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'
import {
  createTask,
  deleteTask,
  updateTask,
} from '../api/taskApi'
import { getApiErrorMessage } from '../api/getApiErrorMessage'
import DeleteConfirmModal from '../components/dashboard/DeleteConfirmModal'
import TaskFormModal from '../components/dashboard/TaskFormModal'
import TaskList from '../components/dashboard/TaskList'
import WorkspaceLayout from '../components/dashboard/WorkspaceLayout'
import useTasks from '../hooks/useTasks'

const taskStatuses = ['To Do', 'In Progress', 'Completed']

function getPageNumbers(currentPage, totalPages) {
  const firstPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4))
  const lastPage = Math.min(totalPages, firstPage + 4)
  return Array.from(
    { length: lastPage - firstPage + 1 },
    (_, index) => firstPage + index,
  )
}

export default function MyTasksPage({ adminView = false }) {
  const [filter, setFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const {
    tasks,
    pageNumber,
    setPageNumber,
    pagination,
    isLoading,
    isRefreshing,
    loadError,
    fetchTasks,
  } = useTasks({
    status: filter === 'All' ? '' : filter,
    searchTerm,
  })
  const [operationError, setOperationError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const deleteRequestInProgress = useRef(false)
  const [busyTaskId, setBusyTaskId] = useState(null)

  function handleFilterChange(value) {
    setFilter(value)
    setPageNumber(1)
  }

  function handleSearchChange(value) {
    setSearchTerm(value)
    setPageNumber(1)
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
      if (!editingTask && pageNumber !== 1) {
        setPageNumber(1)
      } else {
        await fetchTasks()
      }
    } catch (error) {
      setOperationError(
        getApiErrorMessage(error, 'Could not save this task. Please try again.'),
      )
    } finally {
      setIsSaving(false)
    }
  }

  function handleDeleteTask(task) {
    if (deleteRequestInProgress.current) {
      return
    }

    setOperationError('')
    setSuccessMessage('')
    setTaskToDelete(task)
  }

  function closeDeleteModal() {
    if (!isDeleting) {
      setTaskToDelete(null)
    }
  }

  async function confirmDeleteTask() {
    if (!taskToDelete || deleteRequestInProgress.current) {
      return
    }

    deleteRequestInProgress.current = true
    setIsDeleting(true)
    setOperationError('')
    setSuccessMessage('')
    setBusyTaskId(taskToDelete.id)
    try {
      await deleteTask(taskToDelete.id)
      setSuccessMessage('Task deleted successfully.')
      setTaskToDelete(null)
      await fetchTasks()
    } catch (error) {
      setOperationError(
        getApiErrorMessage(error, 'Could not delete this task. Please try again.'),
      )
    } finally {
      setBusyTaskId(null)
      setIsDeleting(false)
      deleteRequestInProgress.current = false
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
      title={adminView ? 'All Tasks' : 'My Tasks'}
      description={
        adminView
          ? 'Review, search, update, and manage tasks across all users.'
          : 'Search, organize, and keep every task moving forward.'
      }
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
        tasks={tasks}
        isAdmin={adminView}
        totalCount={pagination.totalCount}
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
        onFilterChange={handleFilterChange}
        onSearchChange={handleSearchChange}
        onRetry={() => void fetchTasks({ blocking: !tasks.length })}
        onStatusChange={handleStatusChange}
      />
      {pagination.totalCount > 0 && (
        <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:flex-row">
          <p className="m-0 text-xs text-slate-500">
            Showing{' '}
            {Math.min((pageNumber - 1) * pagination.pageSize + 1, pagination.totalCount)}
            {'–'}
            {Math.min(pageNumber * pagination.pageSize, pagination.totalCount)} of{' '}
            {pagination.totalCount} {pagination.totalCount === 1 ? 'task' : 'tasks'}
          </p>
          <nav className="flex items-center gap-1" aria-label="Task pages">
            <button
              className="min-h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              onClick={() => setPageNumber((currentPage) => currentPage - 1)}
              disabled={pageNumber <= 1 || isRefreshing}
            >
              Previous
            </button>
            {getPageNumbers(pageNumber, pagination.totalPages).map((page) => (
              <button
                key={page}
                className={`grid size-9 place-items-center rounded-lg border text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  pageNumber === page
                    ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:bg-indigo-50 hover:text-indigo-700'
                }`}
                type="button"
                aria-label={`Page ${page}`}
                aria-current={pageNumber === page ? 'page' : undefined}
                onClick={() => setPageNumber(page)}
                disabled={isRefreshing}
              >
                {page}
              </button>
            ))}
            <button
              className="min-h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              onClick={() => setPageNumber((currentPage) => currentPage + 1)}
              disabled={pageNumber >= pagination.totalPages || isRefreshing}
            >
              Next
            </button>
          </nav>
        </div>
      )}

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
      {taskToDelete && (
        <DeleteConfirmModal
          task={taskToDelete}
          error={operationError}
          isDeleting={isDeleting}
          onClose={closeDeleteModal}
          onConfirm={() => void confirmDeleteTask()}
        />
      )}
    </WorkspaceLayout>
  )
}
