import { useEffect } from 'react'
import { CircleAlert, CircleCheck, X } from 'lucide-react'

const toastStyles = {
  success: {
    container: 'border-emerald-200 bg-white text-emerald-900',
    icon: 'text-emerald-600',
    Icon: CircleCheck,
    role: 'status',
  },
  error: {
    container: 'border-rose-200 bg-white text-rose-900',
    icon: 'text-rose-600',
    Icon: CircleAlert,
    role: 'alert',
  },
}

export default function ToastNotification({
  type = 'success',
  message,
  onDismiss,
  duration = 4500,
}) {
  const { container, icon, Icon, role } = toastStyles[type]

  useEffect(() => {
    const timeoutId = window.setTimeout(onDismiss, duration)
    return () => window.clearTimeout(timeoutId)
  }, [duration, onDismiss])

  return (
    <div
      className={`fixed right-4 top-4 z-[60] flex w-[min(420px,calc(100vw-2rem))] items-start gap-3 rounded-xl border px-4 py-3.5 shadow-[0_12px_36px_rgba(20,29,52,0.16)] sm:right-6 sm:top-6 ${container}`}
      role={role}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
    >
      <Icon className={`mt-0.5 size-[18px] shrink-0 ${icon}`} aria-hidden="true" />
      <p className="m-0 min-w-0 flex-1 text-sm leading-5">{message}</p>
      <button
        className="grid size-7 shrink-0 place-items-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        type="button"
        aria-label="Dismiss notification"
        onClick={onDismiss}
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
