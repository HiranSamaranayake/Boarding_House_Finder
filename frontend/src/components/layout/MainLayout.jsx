import { Outlet } from 'react-router-dom'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function MainLayout({ fullWidth = false }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-page">
      <Navbar />
      <main
        className={
          fullWidth
            ? 'flex-1'
            : 'mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8'
        }
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
