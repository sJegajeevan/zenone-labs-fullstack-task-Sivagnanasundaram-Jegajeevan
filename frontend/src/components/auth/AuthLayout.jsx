import { Check, CheckSquare, Sparkles } from 'lucide-react'

function BrandMark() {
  return (
    <span
      className="grid size-9 place-items-center rounded-[11px] border border-white/25 bg-white/15 text-white [&_svg]:size-5"
      aria-hidden="true"
    >
      <CheckSquare aria-hidden="true" />
    </span>
  )
}

function TaskPreview({ children, detail }) {
  return (
    <div className="flex items-center gap-[11px] border-t border-white/15 py-3">
      <span
        className="grid size-[19px] shrink-0 place-items-center rounded-md border border-indigo-100/70 text-white [&_svg]:size-[13px]"
        aria-hidden="true"
      >
        {children && <Check aria-hidden="true" />}
      </span>
      <span className="grid min-w-0 gap-1">
        <strong className="overflow-hidden text-ellipsis whitespace-nowrap text-xs font-medium text-white">
          {children || 'Plan a focused week'}
        </strong>
        <span className="text-[10px] text-indigo-100/85">{detail}</span>
      </span>
    </div>
  )
}

export default function AuthLayout({ children }) {
  return (
    <main className="min-h-screen bg-white min-[681px]:grid min-[681px]:grid-cols-[minmax(290px,0.82fr)_minmax(390px,1.18fr)] min-[851px]:grid-cols-[minmax(340px,0.92fr)_minmax(420px,1.08fr)]">
      <aside className="relative hidden min-h-screen flex-col overflow-hidden bg-[radial-gradient(ellipse_at_18%_82%,rgba(80,104,234,0.2),transparent_34%),linear-gradient(145deg,#172b68_0%,#243d89_49%,#5143a3_100%)] px-8 py-[38px] text-white min-[681px]:flex min-[851px]:px-[clamp(28px,5vw,76px)]">
        <div
          className="pointer-events-none absolute right-[-200px] top-[21%] size-[340px] rounded-full border border-white/10 shadow-[0_0_0_42px_rgba(255,255,255,0.025),0_0_0_84px_rgba(255,255,255,0.02)]"
          aria-hidden="true"
        />
        <div className="inline-flex items-center gap-[11px] text-xl font-bold tracking-[-0.5px]">
          <BrandMark />
          <span>ZenTask</span>
        </div>

        <div className="relative z-10 my-auto w-full max-w-[470px] py-[58px]">
          <div className="mb-[22px] inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.25px] text-indigo-100">
            <Sparkles className="size-[15px] text-indigo-200" aria-hidden="true" />
            A clearer way to work
          </div>
          <h2 className="m-0 max-w-[430px] text-[clamp(32px,4vw,48px)] font-semibold leading-[1.12] tracking-[-1.7px] text-white">
            Make room for what matters.
          </h2>
          <p className="mb-[34px] mt-[19px] max-w-[400px] text-[15px] leading-[1.75] text-indigo-100/90">
            Keep your priorities in view, organize your day, and make steady
            progress without the noise.
          </p>

          <div
            className="w-full max-w-[380px] rounded-[17px] border border-white/20 bg-white/10 p-5 shadow-[0_18px_45px_rgba(9,18,61,0.16)] backdrop-blur-xl"
            aria-label="Task list preview"
          >
            <div className="mb-4 flex items-center justify-between text-[13px] font-semibold text-white">
              <span>Today&apos;s focus</span>
              <span className="text-[11px] font-medium text-indigo-100">2 tasks</span>
            </div>
            <TaskPreview detail="Due today">Review project milestones</TaskPreview>
            <TaskPreview detail="Up next">Prepare weekly update</TaskPreview>
          </div>
        </div>

        <div className="text-xs text-indigo-100/80">A little more focus, every day.</div>
      </aside>

      <section className="grid min-h-screen min-w-0 place-items-center px-[22px] py-[35px] min-[681px]:px-6 min-[681px]:py-11">
        <div className="w-full max-w-[420px]">
          <div className="mb-[45px] inline-flex items-center gap-2.5 text-[19px] font-bold tracking-[-0.5px] text-[#202b49] min-[681px]:hidden">
            <BrandMark />
            <span>ZenTask</span>
          </div>
          {children}
        </div>
      </section>
    </main>
  )
}
