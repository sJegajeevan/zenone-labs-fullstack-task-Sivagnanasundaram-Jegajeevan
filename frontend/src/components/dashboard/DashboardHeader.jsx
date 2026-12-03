import { Menu, Plus } from 'lucide-react'

export default function DashboardHeader({
  title,
  description,
  onCreateTask,
  onOpenMenu,
}) {
  return (
    <header className="mb-8 flex items-start justify-between gap-3 sm:mb-10 sm:gap-6">
      <div className="flex min-w-0 items-start gap-3 sm:gap-4">
        <button
          className="grid size-10 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 lg:hidden [&_svg]:size-5"
          type="button"
          aria-label="Open navigation menu"
          onClick={onOpenMenu}
        >
          <Menu aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[1.15px] text-slate-500">
            Your workspace
          </p>
          <h1 className="m-0 text-2xl font-bold tracking-tight text-slate-900 sm:text-[30px]">
            {title}
          </h1>
          <p className="mb-0 mt-2 max-w-lg text-xs leading-5 text-slate-500 sm:text-sm">
            {description}
          </p>
        </div>
      </div>
      {onCreateTask && (
        <button
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white shadow-sm shadow-indigo-200 transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 disabled:cursor-wait disabled:opacity-60 sm:min-h-11 sm:px-4 sm:text-sm [&_svg]:size-[17px]"
          type="button"
          onClick={onCreateTask}
        >
          <Plus aria-hidden="true" />
          <span className="hidden sm:inline">New task</span>
          <span className="sm:hidden">Add</span>
        </button>
      )}
    </header>
  )
}
