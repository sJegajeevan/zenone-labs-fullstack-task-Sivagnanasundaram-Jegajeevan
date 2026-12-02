import { Menu, Plus } from 'lucide-react'

export default function DashboardHeader({ onCreateTask, onOpenMenu }) {
  return (
    <header className="dashboard-header">
      <div className="dashboard-welcome">
        <button
          className="dashboard-menu-button"
          type="button"
          aria-label="Open navigation menu"
          onClick={onOpenMenu}
        >
          <Menu aria-hidden="true" />
        </button>
        <div>
          <p className="dashboard-eyebrow">Your workspace</p>
          <h1>Welcome back</h1>
          <p className="dashboard-subtitle">
            A clear view of your tasks and what needs your attention.
          </p>
        </div>
      </div>
      <button
        className="dashboard-primary-button"
        type="button"
        onClick={onCreateTask}
      >
        <Plus aria-hidden="true" />
        <span>New task</span>
      </button>
    </header>
  )
}
