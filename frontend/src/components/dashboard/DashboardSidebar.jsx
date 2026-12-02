import { LayoutDashboard, ListTodo, LogOut, X } from 'lucide-react'

export default function DashboardSidebar({
  activeSection,
  isMobileOpen,
  onCloseMobile,
  onLogout,
  onNavigate,
}) {
  return (
    <>
      {isMobileOpen && (
        <button
          className="fixed inset-0 z-40 border-0 bg-slate-950/40 lg:hidden"
          type="button"
          aria-label="Close navigation menu"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(290px,calc(100vw-56px))] flex-col border-r border-slate-200 bg-white px-4 py-6 shadow-xl transition-transform duration-200 lg:w-64 lg:translate-x-0 lg:shadow-none ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Main navigation"
      >
        <div className="flex items-center gap-2.5 px-1.5 text-[19px] font-bold tracking-tight text-slate-800">
          <span
            className="grid size-[37px] shrink-0 place-items-center rounded-[11px] bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-indigo-200 [&_svg]:size-[21px]"
            aria-hidden="true"
          >
            <ListTodo aria-hidden="true" />
          </span>
          <span>ZenTask</span>
          <button
            className="ml-auto grid size-8 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 lg:hidden [&_svg]:size-[17px]"
            type="button"
            aria-label="Close navigation menu"
            onClick={onCloseMobile}
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <p className="mb-3 mt-10 px-2.5 text-[10px] font-bold uppercase tracking-[1.15px] text-slate-400">
          Workspace
        </p>
        <nav className="grid gap-1">
          <a
            className={`flex min-h-[43px] items-center gap-3 rounded-lg px-3 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
              activeSection === 'dashboard'
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-700'
            }`}
            href="#overview"
            onClick={() => {
              onNavigate('dashboard')
              onCloseMobile()
            }}
          >
            <LayoutDashboard aria-hidden="true" />
            <span>Dashboard</span>
          </a>
          <a
            className={`flex min-h-[43px] items-center gap-3 rounded-lg px-3 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
              activeSection === 'tasks'
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-700'
            }`}
            href="#my-tasks"
            onClick={() => {
              onNavigate('tasks')
              onCloseMobile()
            }}
          >
            <ListTodo aria-hidden="true" />
            <span>My Tasks</span>
          </a>
        </nav>

        <div className="mt-auto grid gap-3 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2.5 px-1">
            <span
              className="grid size-[34px] shrink-0 place-items-center rounded-full border border-indigo-100 bg-indigo-50 text-[13px] font-bold text-indigo-700"
              aria-hidden="true"
            >
              Z
            </span>
            <span className="grid min-w-0 gap-0.5">
              <strong className="overflow-hidden text-ellipsis whitespace-nowrap text-[11px] font-semibold text-slate-700">
                ZenTask account
              </strong>
              <span className="text-[10px] text-slate-400">Personal workspace</span>
            </span>
          </div>
          <button
            className="flex min-h-[39px] items-center gap-3 rounded-lg px-2.5 text-left text-xs font-semibold text-slate-500 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 [&_svg]:size-[17px]"
            type="button"
            onClick={onLogout}
          >
            <LogOut aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  )
}
