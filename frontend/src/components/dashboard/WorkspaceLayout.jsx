import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAuthRole, setAuthToken } from '../../api/apiClient'
import DashboardHeader from './DashboardHeader'
import DashboardSidebar from './DashboardSidebar'

export default function WorkspaceLayout({
  title,
  description,
  onCreateTask,
  children,
}) {
  const navigate = useNavigate()
  const role = getAuthRole()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  function handleLogout() {
    setAuthToken(null)
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <DashboardSidebar
        isMobileOpen={isMobileMenuOpen}
        role={role}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onLogout={handleLogout}
      />
      <main className="min-h-screen lg:pl-64">
        <div className="mx-auto w-full max-w-[1370px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <DashboardHeader
            title={title}
            description={description}
            onCreateTask={onCreateTask}
            onOpenMenu={() => setIsMobileMenuOpen(true)}
          />
          {children}
        </div>
      </main>
    </div>
  )
}
