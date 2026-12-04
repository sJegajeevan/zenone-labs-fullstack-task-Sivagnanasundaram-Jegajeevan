import { useState } from 'react'
import { Search, Users } from 'lucide-react'
import WorkspaceLayout from '../components/dashboard/WorkspaceLayout'
import useAdminUsers from '../hooks/useAdminUsers'

export default function UserOverviewPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [pageNumber, setPageNumber] = useState(1)
  const { userPage, error, isLoading } = useAdminUsers({
    pageNumber,
    searchTerm,
  })
  const users = userPage?.items || []
  const firstResult = userPage?.totalCount
    ? (userPage.currentPage - 1) * userPage.pageSize + 1
    : 0
  const lastResult = userPage
    ? Math.min(userPage.currentPage * userPage.pageSize, userPage.totalCount)
    : 0

  function handleSearchChange(value) {
    setSearchTerm(value)
    setPageNumber(1)
  }

  return (
    <WorkspaceLayout
      title="User Overview"
      description="Browse normal user accounts and their task totals. Admin accounts are excluded."
    >
      {error && (
        <div
          className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          role="alert"
        >
          {error}
        </div>
      )}

      <section
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:p-5"
        aria-labelledby="normal-users-title"
        aria-busy={isLoading}
      >
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-700">
              <Users aria-hidden="true" />
            </span>
            <div>
              <h2
                className="m-0 text-base font-bold tracking-tight text-slate-800"
                id="normal-users-title"
              >
                Normal users
              </h2>
              <p className="mb-0 mt-1 text-xs text-slate-500">
                {userPage
                  ? `${userPage.totalUsers} normal ${userPage.totalUsers === 1 ? 'user' : 'users'} total`
                  : 'Loading normal user count…'}
              </p>
            </div>
          </div>
          <label className="relative block w-full sm:max-w-sm">
            <span className="sr-only">Search users by name or email</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-500/10"
              type="search"
              value={searchTerm}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search name or email"
            />
          </label>
        </div>

        <div className="mb-4 grid gap-2 sm:hidden" aria-live="polite">
          {isLoading ? (
            <div className="grid gap-2" role="status" aria-label="Loading users">
              {[0, 1, 2].map((item) => (
                <div className="grid gap-2 rounded-lg border border-slate-100 p-3" key={item} aria-hidden="true">
                  <span className="h-3 w-2/5 animate-pulse rounded bg-slate-100" />
                  <span className="h-3 w-3/4 animate-pulse rounded bg-slate-100" />
                  <span className="h-3 w-1/4 animate-pulse rounded bg-slate-100" />
                </div>
              ))}
            </div>
          ) : users.length ? (
            users.map((user) => (
              <article className="grid gap-2 rounded-lg border border-slate-100 bg-white p-3" key={user.email}>
                <h3 className="m-0 break-words text-sm font-semibold text-slate-700">
                  {user.fullName}
                </h3>
                <p className="m-0 break-all text-xs text-slate-500">{user.email}</p>
                <p className="m-0 text-xs text-slate-500">
                  Total tasks: <strong className="text-slate-700">{user.totalTasks}</strong>
                </p>
              </article>
            ))
          ) : (
            <div className="rounded-lg bg-slate-50 px-4 py-8 text-center">
              <p className="m-0 text-xs leading-5 text-slate-500">
                {searchTerm.trim()
                  ? 'No users match that name or email. Try a different search.'
                  : 'No normal users are registered yet.'}
              </p>
              {searchTerm.trim() && (
                <button
                  className="mt-2 rounded px-2 py-1 text-xs font-semibold text-indigo-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  type="button"
                  onClick={() => handleSearchChange('')}
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>

        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3" scope="col">
                  Full Name
                </th>
                <th className="px-4 py-3" scope="col">
                  Email
                </th>
                <th className="px-4 py-3 text-right" scope="col">
                  Total Tasks
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                Array.from({ length: 4 }, (_, index) => (
                  <tr key={index} aria-hidden="true">
                    <td className="px-4 py-4"><span className="block h-3 w-2/3 animate-pulse rounded bg-slate-100" /></td>
                    <td className="px-4 py-4"><span className="block h-3 w-4/5 animate-pulse rounded bg-slate-100" /></td>
                    <td className="px-4 py-4"><span className="ml-auto block h-3 w-8 animate-pulse rounded bg-slate-100" /></td>
                  </tr>
                ))
              ) : users.length ? (
                users.map((user) => (
                  <tr
                    className="text-xs text-slate-700 transition-colors hover:bg-indigo-50/40"
                    key={user.email}
                  >
                    <td className="px-4 py-3.5 font-semibold">{user.fullName}</td>
                    <td className="px-4 py-3.5 text-slate-500">{user.email}</td>
                    <td className="px-4 py-3.5 text-right font-semibold tabular-nums">
                      {user.totalTasks}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    className="px-4 py-10 text-center text-xs text-slate-500"
                    colSpan={3}
                  >
                    <div className="grid justify-items-center gap-2">
                      <span>
                        {searchTerm.trim()
                          ? 'No users match that name or email. Try a different search.'
                          : 'No normal users are registered yet.'}
                      </span>
                      {searchTerm.trim() && (
                        <button
                          className="rounded px-2 py-1 font-semibold text-indigo-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                          type="button"
                          onClick={() => handleSearchChange('')}
                        >
                          Clear search
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row">
          <p className="m-0 text-xs text-slate-500" aria-live="polite">
            {userPage
              ? `Showing ${firstResult}–${lastResult} of ${userPage.totalCount} matching ${userPage.totalCount === 1 ? 'user' : 'users'}`
              : ' '}
          </p>
          <nav className="flex items-center gap-3" aria-label="User pages">
            <button
              className="min-h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              onClick={() => setPageNumber((currentPage) => currentPage - 1)}
              disabled={!userPage || userPage.currentPage <= 1 || isLoading}
            >
              Previous
            </button>
            <span className="text-xs text-slate-500">
              Page {userPage?.currentPage || 1} of{' '}
              {Math.max(userPage?.totalPages || 0, 1)}
            </span>
            <button
              className="min-h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              onClick={() => setPageNumber((currentPage) => currentPage + 1)}
              disabled={
                !userPage ||
                userPage.currentPage >= userPage.totalPages ||
                isLoading
              }
            >
              Next
            </button>
          </nav>
        </div>
      </section>
    </WorkspaceLayout>
  )
}
