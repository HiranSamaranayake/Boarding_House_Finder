import { useEffect, useState } from 'react'
import { getApiHealth } from '../../services/healthService'

export function HomePage() {
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    let active = true
    getApiHealth()
      .then((res) => {
        if (active) {
          setApiStatus(res?.data?.status || 'UP')
        }
      })
      .catch(() => {
        if (active) {
          setApiStatus('OFFLINE')
        }
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          StayFinder
        </h1>
        <p className="mt-2 text-slate-600">
          Boarding House Finder System — React (Vite) + Tailwind CSS + Spring
          Boot 4 REST API.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm">
          <span className="font-medium text-slate-700">Backend API:</span>
          <span
            className={
              apiStatus === 'UP'
                ? 'font-semibold text-emerald-600'
                : apiStatus === 'checking'
                  ? 'font-semibold text-amber-600'
                  : 'font-semibold text-rose-600'
            }
          >
            {apiStatus}
          </span>
        </div>
      </div>
    </div>
  )
}
