import { CheckCircle2, CircleDashed, ListChecks, Timer } from 'lucide-react'

const icons = {
  total: { component: ListChecks, iconClass: 'bg-blue-50 text-blue-700' },
  todo: { component: CircleDashed, iconClass: 'bg-amber-50 text-amber-700' },
  inProgress: { component: Timer, iconClass: 'bg-indigo-50 text-indigo-700' },
  completed: { component: CheckCircle2, iconClass: 'bg-emerald-50 text-emerald-700' },
}

export default function TaskSummaryCard({ label, value, variant, isLoading = false }) {
  const { component: Icon, iconClass } = icons[variant]

  return (
    <article
      className="flex min-h-[104px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:min-h-[111px] sm:px-[18px]"
      aria-busy={isLoading}
    >
      {isLoading ? (
        <div className="grid w-full gap-3" aria-hidden="true">
          <span className="h-3 w-24 animate-pulse rounded bg-slate-100" />
          <span className="h-7 w-14 animate-pulse rounded bg-slate-100" />
        </div>
      ) : (
        <>
          <div className="grid gap-2.5">
            <span className="text-[10px] font-semibold text-slate-500 sm:text-[11px]">
              {label}
            </span>
            <strong className="text-2xl font-bold leading-none tracking-tight text-slate-800 sm:text-[27px]">
              {value}
            </strong>
          </div>
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-xl sm:size-10 [&_svg]:size-[18px] ${iconClass}`}
            aria-hidden="true"
          >
            <Icon aria-hidden="true" />
          </span>
        </>
      )}
    </article>
  )
}
