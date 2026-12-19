import { Link, Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'

export function DashboardLayout({ title = 'Dashboard', navItems = [] }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 md:flex-row sm:px-6 lg:px-8">
        <aside className="w-full shrink-0 rounded-lg border border-slate-200 bg-white p-4 md:w-64">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </h2>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <section className="flex-1 rounded-lg border border-slate-200 bg-white p-6">
          <Outlet />
        </section>
      </div>
    </div>
  )
}
