import { useEffect, useState } from 'react'
import { getApiHealth } from '../../services/healthService'

export function HomePage() {
  const [apiStatus, setApiStatus] = useState('checking')
  const [searchQuery, setSearchQuery] = useState('')
  const [roomType, setRoomType] = useState('All')
  const [maxRent, setMaxRent] = useState('Any')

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

   const handleSearch = (e) => {
    e.preventDefault()
    alert(`Searching for: "${searchQuery || 'All areas'}" | Type: ${roomType} | Budget: ${maxRent}`)
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* 1. Hero Section (Dark Navy Blue) */}
      <section className="bg-[#0a1f44] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs">
                <span className="text-slate-200">Backend API:</span>
                <span
                  className={
                    apiStatus === 'UP'
                      ? 'font-semibold text-emerald-400'
                      : apiStatus === 'checking'
                        ? 'font-semibold text-amber-300'
                        : 'font-semibold text-rose-400'
                  }
                >
                  {apiStatus}
                </span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Find a boarding house near campus or work
              </h1>
              <p className="mt-4 max-w-xl text-base text-slate-300 sm:text-lg">
                Browse verified single rooms, shared rooms, and annexes with clear
                monthly rates and direct owner phone or WhatsApp contact.
              </p>
            </div>

                    {/* Right Image Card + Stats (Upgraded UI) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
                <div className="overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"
                    alt="Modern student boarding room"
                    className="h-52 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-60"
                  />
                </div>
                <div className="grid grid-cols-3 divide-x divide-slate-100 bg-white py-4 text-center">
                  <div>
                    <div className="text-xl font-extrabold text-[#0a1f44]">42+</div>
                    <div className="mt-0.5 text-xs font-medium text-slate-500">Active listings</div>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-emerald-600">0%</div>
                    <div className="mt-0.5 text-xs font-medium text-slate-500">Agent fee</div>
                  </div>
                  <div>
                    <div className="text-xl font-extrabold text-[#0a1f44]">4</div>
                    <div className="mt-0.5 text-xs font-medium text-slate-500">Popular areas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-10 rounded-xl bg-white p-3 text-slate-900 shadow-lg"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="md:col-span-5">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Location or university
                </label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Neighborhood, street, or campus"
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0a1f44] focus:outline-none"
                />
              </div>

              <div className="md:col-span-3">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Room type
                </label>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0a1f44] focus:outline-none"
                >
                  <option value="All">All room types</option>
                  <option value="Single">Single room</option>
                  <option value="Shared">Shared room</option>
                  <option value="Annex">Private annex</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Max rent / month
                </label>
                <select
                  value={maxRent}
                  onChange={(e) => setMaxRent(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-[#0a1f44] focus:outline-none"
                >
                  <option value="Any">Any budget</option>
                  <option value="20000">Up to 20,000</option>
                  <option value="35000">Up to 35,000</option>
                  <option value="50000">Up to 50,000</option>
                </select>
              </div>

              <div className="flex items-end md:col-span-2">
                <button
                  type="submit"
                  className="w-full rounded-md bg-[#0a1f44] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#143066]"
                >
                  Search
                </button>
              </div>
            </div>
          </form>

          {/* Popular Areas */}
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span>Popular areas:</span>
            {['University Quarter', 'Northgate', 'Central Station', 'Parkside'].map(
              (area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => setSearchQuery(area)}
                  className="font-semibold text-white hover:underline"
                >
                  {area}
                </button>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
