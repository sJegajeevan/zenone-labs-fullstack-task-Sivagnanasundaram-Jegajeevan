import { useEffect } from 'react'
import { AlertTriangle, LoaderCircle, Trash2, X } from 'lucide-react'

export default function DeleteConfirmModal({
  task,
  error,
  isDeleting,
  onClose,
  onConfirm,
}) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && !isDeleting) {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isDeleting, onClose])

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onClose()
        }
      }}
    >
      <section
        className="w-full max-w-[440px] rounded-2xl border border-white/60 bg-white p-5 shadow-[0_22px_65px_rgba(20,29,52,0.2)] sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-confirm-title"
        aria-describedby="delete-confirm-description"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <span
            className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700 [&_svg]:size-5"
            aria-hidden="true"
          >
            <Trash2 />
          </span>
          <button
            className="grid size-[34px] shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-50 [&_svg]:size-[17px]"
            type="button"
            aria-label="Close delete confirmation"
            onClick={onClose}
            disabled={isDeleting}
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <h2
          className="m-0 text-lg font-bold tracking-tight text-slate-800"
          id="delete-confirm-title"
        >
          Delete this task?
        </h2>
        <p
          className="mb-0 mt-2 break-words text-sm leading-6 text-slate-600"
          id="delete-confirm-description"
        >
          Are you sure you want to delete <span className="font-semibold text-slate-800">“{task.title}”</span>?
          This action cannot be undone.
        </p>

        {error && (
          <p className="mb-0 mt-4 flex items-start gap-2 text-xs leading-5 text-rose-700" role="alert">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}

        <div className="mt-6 flex flex-col-reverse justify-end gap-2 border-t border-slate-100 pt-4 sm:flex-row">
          <button
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-50"
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            autoFocus
          >
            Cancel
          </button>
          <button
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-rose-600 px-4 text-xs font-semibold text-white shadow-sm hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 disabled:cursor-wait disabled:opacity-60"
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <>
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                Deleting…
              </>
            ) : (
              <>
                <Trash2 className="size-4" aria-hidden="true" />
                Delete Task
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  )
}
