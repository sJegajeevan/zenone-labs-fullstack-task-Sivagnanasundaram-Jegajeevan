import { ClipboardList, Plus, RefreshCw } from 'lucide-react'
import TaskCard from './TaskCard'

export default function TaskList({
  tasks,
  isAdmin = false,
  totalCount,
  filter,
  searchTerm,
  isLoading,
  hasLoadError,
  errorMessage,
  isRefreshing,
  busyTaskId,
  onCreateTask,
  onDeleteTask,
  onEditTask,
  onFilterChange,
  onSearchChange,
  onRetry,
  onStatusChange,
}) {
  const filters = ['All', 'To Do', 'In Progress', 'Completed']

  return (
    <section className="mt-9 scroll-mt-6 sm:mt-11" id="my-tasks" aria-labelledby="task-list-title">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-[1.15px] text-slate-500">
            Stay on top of it
          </p>
          <h2 className="m-0 text-lg font-bold tracking-tight text-slate-800" id="task-list-title">
            {isAdmin ? 'All tasks' : 'My tasks'}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          {isRefreshing && (
            <span className="text-[10px] text-slate-500" role="status">
              Refreshing…
            </span>
          )}
          <span className="inline-flex min-h-[25px] items-center rounded-full border border-slate-200 bg-white px-2.5 text-[10px] font-semibold text-slate-500">
            {totalCount} {totalCount === 1 ? 'task' : 'tasks'}
          </span>
        </div>
      </div>

      <div className="my-4">
        <label className="sr-only" htmlFor="task-search">
          Search tasks by title
        </label>
        <input
          className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/10 sm:max-w-sm"
          id="task-search"
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search tasks by title"
        />
      </div>

      <div className="my-4 flex flex-wrap gap-2" role="group" aria-label="Filter tasks by status">
        {filters.map((status) => (
          <button
            key={status}
            className={`min-h-8 rounded-lg border px-3 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
              filter === status
                ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                : 'border-transparent bg-transparent text-slate-500 hover:bg-indigo-50 hover:text-indigo-700'
            }`}
            type="button"
            aria-pressed={filter === status}
            onClick={() => onFilterChange(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex min-h-[190px] items-center justify-center gap-3 text-xs text-slate-500" role="status" aria-live="polite">
          <span className="size-[18px] animate-spin rounded-full border-2 border-indigo-100 border-t-indigo-600" />
          <span>Loading your tasks…</span>
        </div>
      ) : tasks.length > 0 ? (
        <div className="grid gap-2.5">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              showOwner={isAdmin}
              isBusy={busyTaskId === task.id}
              onDelete={onDeleteTask}
              onEdit={onEditTask}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      ) : hasLoadError ? (
        <div className="grid min-h-[210px] content-center justify-items-center gap-2 rounded-xl border border-rose-100 bg-white px-5 py-8 text-center" role="alert">
          <strong className="text-sm font-semibold text-slate-700">
            Your tasks could not be loaded
          </strong>
          <span className="max-w-md text-xs leading-5 text-slate-500">
            {errorMessage || 'Retry the request to check your task list.'}
          </span>
          <button
            className="mt-2 inline-flex min-h-9 items-center gap-2 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
            type="button"
            onClick={onRetry}
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      ) : (
        <div className="flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white/80 px-5 py-8 text-center">
          <span className="mb-3.5 grid size-12 place-items-center rounded-2xl bg-indigo-50 text-indigo-700 [&_svg]:size-[22px]" aria-hidden="true">
            <ClipboardList aria-hidden="true" />
          </span>
          <h3 className="m-0 text-sm font-semibold text-slate-800">
            {searchTerm
              ? 'No matching tasks'
              : filter === 'All'
                ? 'No tasks yet'
                : `No ${filter.toLowerCase()} tasks`}
          </h3>
          <p className="mb-0 mt-2 max-w-sm text-[11px] leading-5 text-slate-500">
            {searchTerm
              ? 'Try another title or adjust your status filter.'
              : filter === 'All'
                ? 'Add your first task and start making progress.'
                : 'There are no tasks in this status right now.'}
          </p>
          {searchTerm ? (
            <button
              className="mt-1 rounded px-2 py-1 text-[11px] font-bold text-indigo-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              type="button"
              onClick={() => onSearchChange('')}
            >
              Clear search
            </button>
          ) : filter === 'All' ? (
            <button
              className="mt-1 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 [&_svg]:size-[17px]"
              type="button"
              onClick={onCreateTask}
            >
              <Plus aria-hidden="true" />
              Create your first task
            </button>
          ) : (
            <button
              className="mt-1 rounded px-2 py-1 text-[11px] font-bold text-indigo-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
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
