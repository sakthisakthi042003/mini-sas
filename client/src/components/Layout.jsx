import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const navLinkBase =
  'px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-slate-100'

export default function Layout() {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/templates" className="flex items-center gap-2">
            <span className="rounded bg-indigo-600 px-2 py-1 text-xs font-semibold text-white">
              Mini SaaS
            </span>
            <span className="text-sm font-semibold text-slate-800">
              Template Store
            </span>
          </Link>

          <nav className="flex items-center gap-4">
            <NavLink
              to="/templates"
              className={({ isActive }) =>
                `${navLinkBase} ${
                  isActive ? 'bg-slate-900 text-white hover:bg-slate-900/90' : 'text-slate-700'
                }`
              }
            >
              Templates
            </NavLink>
            {isAuthenticated && (
              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  `${navLinkBase} ${
                    isActive ? 'bg-slate-900 text-white hover:bg-slate-900/90' : 'text-slate-700'
                  }`
                }
              >
                My Favorites
              </NavLink>
            )}

            {!isAuthenticated && (
              <>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `${navLinkBase} ${
                      isActive
                        ? 'bg-slate-900 text-white hover:bg-slate-900/90'
                        : 'text-slate-700'
                    }`
                  }
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `${navLinkBase} ${
                      isActive
                        ? 'bg-indigo-600 text-white hover:bg-indigo-600/90'
                        : 'text-indigo-600'
                    }`
                  }
                >
                  Register
                </NavLink>
              </>
            )}

            {isAuthenticated && (
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-600">
                  Signed in as <span className="font-medium">{user?.email}</span>
                </span>
                <button
                  onClick={logout}
                  className="rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Logout
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

