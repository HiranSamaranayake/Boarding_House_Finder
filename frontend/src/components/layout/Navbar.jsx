import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import {
  CloseIcon,
  LogOutIcon,
  MenuIcon,
  StayFinderLogoMark,
  UserIcon,
} from '../common/Icons'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/find-boarding-houses', label: 'Find Boarding Houses', end: false },
]

function getDesktopLinkClass({ isActive }) {
  return [
    'relative inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-brand-light text-brand-primary'
      : 'text-text-secondary hover:bg-slate-50 hover:text-text-main',
  ].join(' ')
}

function getMobileLinkClass({ isActive }) {
  return [
    'block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors',
    isActive
      ? 'bg-brand-light text-brand-primary'
      : 'text-text-secondary hover:bg-slate-50 hover:text-text-main',
  ].join(' ')
}

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-surface-card/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 rounded-lg"
          >
            <StayFinderLogoMark className="h-8 w-8 shrink-0" />
            <span className="text-lg font-bold tracking-tight text-brand-dark">
              Stay<span className="text-brand-primary">Finder</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={getDesktopLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-lg border border-surface-border bg-surface-page px-3 py-1.5 text-sm font-medium text-text-main">
                <UserIcon className="h-4 w-4 text-brand-primary" />
                <span className="max-w-[140px] truncate">
                  {user?.name || 'Account'}
                </span>
              </span>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-surface-border bg-surface-card px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-text-main cursor-pointer"
              >
                <LogOutIcon className="h-4 w-4" />
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-text-main transition-colors hover:bg-slate-50 hover:text-brand-primary"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-surface-border p-2 text-text-main transition-colors hover:bg-slate-50 md:hidden cursor-pointer"
        >
          {mobileMenuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-surface-border bg-surface-card md:hidden"
        >
          <div className="space-y-1 px-4 pt-3 pb-4">
            <nav aria-label="Mobile" className="space-y-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={closeMobileMenu}
                  className={getMobileLinkClass}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-3 border-t border-surface-border pt-3">
              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 rounded-lg bg-surface-page px-3.5 py-2 text-sm font-medium text-text-main">
                    <UserIcon className="h-4 w-4 text-brand-primary" />
                    <span className="truncate">{user?.name || 'Account'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      logout()
                      closeMobileMenu()
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-slate-50 hover:text-text-main cursor-pointer"
                  >
                    <LogOutIcon className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="flex-1 rounded-lg border border-surface-border px-4 py-2 text-center text-sm font-medium text-text-main transition-colors hover:bg-slate-50"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMobileMenu}
                    className="flex-1 rounded-lg bg-brand-primary px-4 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
