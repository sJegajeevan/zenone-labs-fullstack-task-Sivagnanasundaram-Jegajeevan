import { Check, CheckSquare, Sparkles } from 'lucide-react'

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <CheckSquare />
    </span>
  )
}

function TaskPreview({ children, detail }) {
  return (
    <div className="preview-task">
      <span className="preview-check" aria-hidden="true">
        {children && <Check />}
      </span>
      <span className="preview-task-copy">
        <strong>{children || 'Plan a focused week'}</strong>
        <span>{detail}</span>
      </span>
    </div>
  )
}

export default function AuthLayout({ children }) {
  return (
    <main className="auth-page">
      <aside className="auth-aside">
        <div className="brand">
          <BrandMark />
          <span>ZenTask</span>
        </div>

        <div className="aside-content">
          <div className="aside-label">
            <Sparkles aria-hidden="true" />
            A clearer way to work
          </div>
          <h2>Make room for what matters.</h2>
          <p className="aside-description">
            Keep your priorities in view, organize your day, and make steady
            progress without the noise.
          </p>

          <div className="preview-card" aria-label="Task list preview">
            <div className="preview-heading">
              <span>Today&apos;s focus</span>
              <span>2 tasks</span>
            </div>
            <TaskPreview detail="Due today">Review project milestones</TaskPreview>
            <TaskPreview detail="Up next">Prepare weekly update</TaskPreview>
          </div>
        </div>

        <div className="aside-footer">A little more focus, every day.</div>
      </aside>

      <section className="auth-main">
        <div className="auth-card">
          <div className="mobile-brand">
            <BrandMark />
            <span>ZenTask</span>
          </div>
          {children}
        </div>
      </section>
    </main>
  )
}
