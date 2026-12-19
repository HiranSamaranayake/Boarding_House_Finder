import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-bold tracking-tight text-indigo-600">
          StayFinder
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-indigo-600">
            Home
          </Link>
          {isAuthenticated ? (
            <>
              <span className="text-slate-500">{user?.name}</span>
              <button
                type="button"
                onClick={logout}
                className="rounded-md bg-slate-100 px-3 py-1.5 text-slate-700 hover:bg-slate-200"
              >
                Logout
              </button>
            </>
          ) : (
            <span className="text-xs text-slate-400">
              Auth routes ready to wire
            </span>
          )}
        </nav>
      </div>
    </header>
  )
}
