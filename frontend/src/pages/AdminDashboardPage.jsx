import { useMemo } from 'react'
import { ArrowRight, CalendarDays, ClipboardList, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import TaskSummaryCard from '../components/dashboard/TaskSummaryCard'
import WorkspaceLayout from '../components/dashboard/WorkspaceLayout'
import useAdminSummary from '../hooks/useAdminSummary'

const taskStatuses = [
  { label: 'To Do', key: 'toDoTasks', color: 'bg-amber-400' },
  { label: 'In Progress', key: 'inProgressTasks', color: 'bg-indigo-500' },
  { label: 'Completed', key: 'completedTasks', color: 'bg-emerald-500' },
]

function formatDueDate(dueDate) {
  if (!dueDate) {
    return 'No due date'
  }
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(dueDate))
}

function LoadingRows({ count = 3 }) {
  return (
    <div className="grid gap-4" role="status" aria-label="Loading dashboard data">
      {Array.from({ length: count }, (_, index) => (
        <div className="grid gap-2" key={index} aria-hidden="true">
          <span className="h-3 w-2/5 animate-pulse rounded bg-slate-100" />
          <span className="h-2.5 w-full animate-pulse rounded-full bg-slate-100" />
        </div>
      ))}
    </div>
  )
}

export default function AdminDashboardPage() {
  const { summary, error, isLoading } = useAdminSummary()
  const taskTotal = summary?.totalTasks || 0
  const chartStatuses = useMemo(
    () =>
      taskStatuses.map((status) => ({
        ...status,
        count: summary?.[status.key] || 0,
        percentage: taskTotal
          ? Math.round(((summary?.[status.key] || 0) / taskTotal) * 100)
          : 0,
      })),
    [summary, taskTotal],
  )

  return (
    <WorkspaceLayout
      title="Admin Dashboard"
      description="Monitor registered users and task activity across ZenTask."
    >
      {error && (
        <div
          className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          role="alert"
        >
          {error}
        </div>
      )}

      <section aria-label="Platform summary">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
            {[0, 1, 2, 3, 4].map((item) => (
              <article
                className="flex min-h-[104px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:min-h-[111px] sm:px-[18px]"
                key={item}
                aria-hidden="true"
              >
                <span className="grid flex-1 gap-3">
                  <span className="h-3 w-3/4 animate-pulse rounded bg-slate-100" />
                  <span className="h-7 w-14 animate-pulse rounded bg-slate-100" />
                </span>
                <span className="size-10 animate-pulse rounded-xl bg-indigo-50" />
              </article>
            ))}
          </div>
        ) : summary ? (
          <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
            <article className="flex min-h-[104px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:min-h-[111px] sm:px-[18px]">
              <div className="grid gap-2.5">
                <span className="text-[10px] font-semibold text-slate-500 sm:text-[11px]">
                  Registered Users
                </span>
                <strong className="text-2xl font-bold leading-none tracking-tight text-slate-800 sm:text-[27px]">
                  {summary.totalUsers}
                </strong>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-700 sm:size-10">
                <Users aria-hidden="true" />
              </span>
            </article>
            <TaskSummaryCard
              label="Total Tasks"
              value={summary.totalTasks}
              variant="total"
            />
            <TaskSummaryCard
              label="To Do"
              value={summary.toDoTasks}
              variant="todo"
            />
            <TaskSummaryCard
              label="In Progress"
              value={summary.inProgressTasks}
              variant="inProgress"
            />
            <TaskSummaryCard
              label="Completed"
              value={summary.completedTasks}
              variant="completed"
            />
          </div>
        ) : null}
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:p-5"
          aria-labelledby="status-overview-title"
        >
          <div className="mb-5">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[1.15px] text-slate-500">
              Task distribution
            </p>
            <h2
              className="m-0 text-base font-bold tracking-tight text-slate-800"
              id="status-overview-title"
            >
              Status overview
            </h2>
          </div>
          {isLoading ? (
            <LoadingRows />
          ) : (
            <div className="grid gap-5" role="list" aria-label="Task status counts">
              {chartStatuses.map((status) => (
                <div className="grid gap-2" key={status.key} role="listitem">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-slate-700">
                      {status.label}
                    </span>
                    <span className="text-slate-500">
                      {status.count} ({status.percentage}%)
                    </span>
                  </div>
                  <div
                    className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-label={`${status.label} tasks`}
                    aria-valuemin={0}
                    aria-valuemax={Math.max(taskTotal, 1)}
                    aria-valuenow={status.count}
                  >
                    <div
                      className={`h-full rounded-full transition-[width] ${status.color}`}
                      style={{ width: `${status.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:p-5"
          aria-labelledby="recent-admin-tasks-title"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[1.15px] text-slate-500">
                Latest additions
              </p>
              <h2
                className="m-0 text-base font-bold tracking-tight text-slate-800"
                id="recent-admin-tasks-title"
              >
                Recently created tasks
              </h2>
            </div>
            <ClipboardList
              className="size-5 shrink-0 text-indigo-600"
              aria-hidden="true"
            />
          </div>
          {isLoading ? (
            <div className="grid gap-2" role="status" aria-label="Loading recent tasks">
              {[0, 1, 2].map((item) => (
                <div className="flex min-h-[54px] items-center gap-3 rounded-lg bg-slate-50 px-3 py-3" key={item} aria-hidden="true">
                  <span className="size-4 animate-pulse rounded bg-indigo-100" />
                  <span className="grid flex-1 gap-2">
                    <span className="h-3 w-3/5 animate-pulse rounded bg-slate-200" />
                    <span className="h-2.5 w-2/5 animate-pulse rounded bg-slate-100" />
                  </span>
                </div>
              ))}
            </div>
          ) : summary?.recentTasks.length ? (
            <ul className="m-0 grid list-none gap-2 p-0">
              {summary.recentTasks.map((task) => (
                <li
                  className="flex min-w-0 flex-col gap-2 rounded-lg bg-slate-50 px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
                  key={task.id}
                >
                  <div className="flex min-w-0 items-start gap-2.5">
                    <ClipboardList
                      className="mt-0.5 size-4 shrink-0 text-indigo-600"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="m-0 truncate text-xs font-semibold text-slate-700">
                        {task.title}
                      </p>
                      <p className="mb-0 mt-1 text-[10px] text-slate-500">
                        Owner: {task.ownerName} · User #{task.ownerUserId}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 pl-6 sm:pl-0">
                    <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500">
                      {task.status}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                      <CalendarDays className="size-3" aria-hidden="true" />
                      {formatDueDate(task.dueDate)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 rounded-lg bg-slate-50 px-4 py-8 text-center text-xs text-slate-500">
              No tasks have been created yet.
            </p>
          )}
        </section>
      </div>

      <section className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-indigo-600 px-5 py-5 text-white sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="m-0 text-base font-bold">Need to manage a task?</h2>
          <p className="mb-0 mt-1 text-xs text-indigo-100">
            Search, review, and manage tasks across all users.
          </p>
        </div>
        <Link
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg bg-white px-4 text-xs font-bold text-indigo-700 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          to="/admin/tasks"
        >
          Open All Tasks <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
    </WorkspaceLayout>
  )
}
