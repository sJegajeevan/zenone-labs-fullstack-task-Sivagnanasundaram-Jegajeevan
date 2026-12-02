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
          className="dashboard-sidebar-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={onCloseMobile}
        />
      )}
      <aside
        className={`dashboard-sidebar${isMobileOpen ? ' is-mobile-open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="dashboard-brand">
          <span className="dashboard-brand-mark" aria-hidden="true">
            <ListTodo />
          </span>
          <span>ZenTask</span>
          <button
            className="dashboard-sidebar-close"
            type="button"
            aria-label="Close navigation menu"
            onClick={onCloseMobile}
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <p className="dashboard-nav-label">Workspace</p>
        <nav className="dashboard-nav">
          <a
            className={activeSection === 'dashboard' ? 'is-active' : ''}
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
            className={activeSection === 'tasks' ? 'is-active' : ''}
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

        <div className="dashboard-sidebar-bottom">
          <div className="sidebar-user">
            <span className="sidebar-avatar" aria-hidden="true">
              Z
            </span>
            <span className="sidebar-user-copy">
              <strong>ZenTask account</strong>
              <span>Personal workspace</span>
            </span>
          </div>
          <button className="dashboard-logout" type="button" onClick={onLogout}>
            <LogOut aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  )
}
