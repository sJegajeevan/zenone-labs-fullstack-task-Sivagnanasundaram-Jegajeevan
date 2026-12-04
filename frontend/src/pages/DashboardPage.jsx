import { useMemo } from 'react'
import { AlertCircle, ArrowRight, CalendarDays, ClipboardList, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import useTasks from '../hooks/useTasks'
import TaskSummaryCard from '../components/dashboard/TaskSummaryCard'
import WorkspaceLayout from '../components/dashboard/WorkspaceLayout'

function formatDueDate(dueDate) {
  const date = new Date(dueDate)
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export default function DashboardPage() {
  const {
    tasks,
    pagination,
    statusCounts,
    isLoading,
    loadError,
    fetchTasks,
  } = useTasks({ pageSize: 100 })

  const summary = useMemo(
    () => ({
      total: pagination.totalCount,
      todo: statusCounts['To Do'] || 0,
      inProgress: statusCounts['In Progress'] || 0,
      completed: statusCounts.Completed || 0,
    }),
    [pagination.totalCount, statusCounts],
  )

  const recentTasks = useMemo(
    () => [...tasks].sort((a, b) => b.id - a.id).slice(0, 5),
    [tasks],
  )

  const upcomingTasks = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10)
    return tasks
      .filter(
        (task) =>
          task.status !== 'Completed' &&
          task.dueDate &&
          task.dueDate.slice(0, 10) >= today,
      )
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 5)
  }, [tasks])

  return (
    <WorkspaceLayout
      title="Welcome back"
      description="A clear view of your tasks and what needs your attention."
    >
      <section id="overview" aria-labelledby="overview-title">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[1.15px] text-slate-500">
              At a glance
            </p>
            <h2 className="m-0 text-lg font-bold tracking-tight text-slate-800" id="overview-title">
              Task overview
            </h2>
          </div>
          <span className="hidden pb-0.5 text-xs text-slate-400 sm:inline">
            Your progress, all in one place
          </span>
        </div>

        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-busy={isLoading}>
          <TaskSummaryCard label="Total Tasks" value={summary.total} variant="total" isLoading={isLoading} />
          <TaskSummaryCard label="To Do" value={summary.todo} variant="todo" isLoading={isLoading} />
          <TaskSummaryCard
            label="In Progress"
            value={summary.inProgress}
            variant="inProgress"
            isLoading={isLoading}
          />
          <TaskSummaryCard
            label="Completed"
            value={summary.completed}
            variant="completed"
            isLoading={isLoading}
          />
        </div>
      </section>

      {loadError && (
        <div
          className="mt-5 flex flex-wrap items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-5 text-rose-800"
          role="alert"
        >
          <AlertCircle className="size-[18px] shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1">{loadError}</span>
          <button
            className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
            type="button"
            onClick={() => void fetchTasks({ blocking: !tasks.length })}
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <section
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:p-5"
          aria-labelledby="recent-tasks-title"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[1.15px] text-slate-500">
                Latest updates
              </p>
              <h2 className="m-0 text-base font-bold tracking-tight text-slate-800" id="recent-tasks-title">
                Recent tasks
              </h2>
            </div>
            <Link
              className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              to="/tasks"
            >
              My Tasks{' '}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid gap-2" role="status" aria-label="Loading recent tasks">
              {[0, 1, 2].map((item) => (
                <div className="flex min-h-11 items-center gap-3 rounded-lg bg-slate-50 px-3 py-3" key={item} aria-hidden="true">
                  <span className="size-4 animate-pulse rounded bg-indigo-100" />
                  <span className="h-3 w-3/5 animate-pulse rounded bg-slate-200" />
                  <span className="ml-auto h-5 w-16 animate-pulse rounded-full bg-white" />
                </div>
              ))}
            </div>
          ) : recentTasks.length > 0 ? (
            <ul className="m-0 grid list-none gap-2 p-0">
              {recentTasks.map((task) => (
                <li
                  className="flex min-w-0 items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-3"
                  key={task.id}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <ClipboardList className="size-4 shrink-0 text-indigo-600" aria-hidden="true" />
                    <span className="truncate text-xs font-semibold text-slate-700">
                      {task.title}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500">
                    {task.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 rounded-lg bg-slate-50 px-4 py-8 text-center text-xs text-slate-500">
              No tasks yet. Create your first task to see it here.
            </p>
          )}
        </section>

        <section
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:p-5"
          aria-labelledby="upcoming-title"
        >
          <div className="mb-4">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[1.15px] text-slate-500">
              Plan ahead
            </p>
            <h2 className="m-0 text-base font-bold tracking-tight text-slate-800" id="upcoming-title">
              Upcoming deadlines
            </h2>
          </div>

          {isLoading ? (
            <div className="grid gap-2" role="status" aria-label="Loading upcoming deadlines">
              {[0, 1, 2].map((item) => (
                <div className="flex min-h-11 items-start gap-3 rounded-lg bg-slate-50 px-3 py-3" key={item} aria-hidden="true">
                  <span className="mt-0.5 size-4 animate-pulse rounded bg-indigo-100" />
                  <span className="grid flex-1 gap-2">
                    <span className="h-3 w-3/5 animate-pulse rounded bg-slate-200" />
                    <span className="h-2.5 w-2/5 animate-pulse rounded bg-slate-100" />
                  </span>
                </div>
              ))}
            </div>
          ) : upcomingTasks.length > 0 ? (
            <ul className="m-0 grid list-none gap-2 p-0">
              {upcomingTasks.map((task) => (
                <li className="flex min-w-0 items-start gap-2.5 rounded-lg bg-slate-50 px-3 py-3" key={task.id}>
                  <CalendarDays className="mt-0.5 size-4 shrink-0 text-indigo-600" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="m-0 truncate text-xs font-semibold text-slate-700">
                      {task.title}
                    </p>
                    <p className="mb-0 mt-1 text-[10px] text-slate-500">
                      Due {formatDueDate(task.dueDate)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 rounded-lg bg-slate-50 px-4 py-8 text-center text-xs text-slate-500">
              No upcoming deadlines.
            </p>
          )}
        </section>
      </div>

      <section className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-indigo-600 px-5 py-5 text-white sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="m-0 text-base font-bold">Ready to make progress?</h2>
          <p className="mb-0 mt-1 text-xs text-indigo-100">
            View, organize, and update all of your tasks.
          </p>
        </div>
        <Link
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg bg-white px-4 text-xs font-bold text-indigo-700 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          to="/tasks"
        >
          Go to My Tasks{' '}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
    </WorkspaceLayout>
  )
}
