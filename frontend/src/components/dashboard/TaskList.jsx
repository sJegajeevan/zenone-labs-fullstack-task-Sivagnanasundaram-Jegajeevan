import { ClipboardList, Plus } from 'lucide-react'
import TaskCard from './TaskCard'

export default function TaskList({
  tasks,
  filter,
  isLoading,
  hasLoadError,
  isRefreshing,
  busyTaskId,
  onCreateTask,
  onDeleteTask,
  onEditTask,
  onFilterChange,
  onStatusChange,
}) {
  const filters = ['All', 'To Do', 'In Progress', 'Completed']

  return (
    <section className="task-section" id="my-tasks" aria-labelledby="task-list-title">
      <div className="task-section-header">
        <div>
          <p className="dashboard-eyebrow">Stay on top of it</p>
          <h2 id="task-list-title">My tasks</h2>
        </div>
        <div className="task-section-tools">
          {isRefreshing && <span className="refreshing-label">Refreshing…</span>}
          <span className="task-total-label">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
          </span>
        </div>
      </div>

      <div className="task-filter-row" role="group" aria-label="Filter tasks by status">
        {filters.map((status) => (
          <button
            key={status}
            className={`task-filter${filter === status ? ' is-selected' : ''}`}
            type="button"
            aria-pressed={filter === status}
            onClick={() => onFilterChange(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="task-list-loading" role="status" aria-live="polite">
          <span className="loading-indicator" />
          Loading your tasks…
        </div>
      ) : tasks.length > 0 ? (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              isBusy={busyTaskId === task.id}
              onDelete={onDeleteTask}
              onEdit={onEditTask}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      ) : hasLoadError ? (
        <div className="task-list-error-state" role="status">
          <strong>Your tasks could not be loaded</strong>
          <span>Retry the request to check your task list.</span>
        </div>
      ) : (
        <div className="task-empty-state">
          <span className="task-empty-icon" aria-hidden="true">
            <ClipboardList />
          </span>
          <h3>{filter === 'All' ? 'No tasks yet' : `No ${filter.toLowerCase()} tasks`}</h3>
          <p>
            {filter === 'All'
              ? 'Add your first task and start making progress.'
              : 'There are no tasks in this status right now.'}
          </p>
          {filter === 'All' ? (
            <button
              className="dashboard-primary-button"
              type="button"
              onClick={onCreateTask}
            >
              <Plus aria-hidden="true" />
              Create your first task
            </button>
          ) : (
            <button
              className="task-filter-reset"
              type="button"
              onClick={() => onFilterChange('All')}
            >
              View all tasks
            </button>
          )}
        </div>
      )}
    </section>
  )
}
