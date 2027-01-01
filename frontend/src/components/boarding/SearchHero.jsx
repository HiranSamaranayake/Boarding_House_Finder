import { useState } from 'react'
import { MapPinIcon, SearchIcon } from '../common/Icons'

const MAX_SEARCH_LENGTH = 100

export function SearchHero({
  initialQuery = '',
  initialLocation = '',
  onSearch,
}) {
  const [query, setQuery] = useState(initialQuery)
  const [location, setLocation] = useState(initialLocation)
  const [validationError, setValidationError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedQuery = query.trim()
    const trimmedLocation = location.trim()

    if (trimmedQuery.length > MAX_SEARCH_LENGTH) {
      setValidationError(
        `Boarding house name must be ${MAX_SEARCH_LENGTH} characters or fewer.`
      )
      return
    }

    if (trimmedLocation.length > MAX_SEARCH_LENGTH) {
      setValidationError(
        `City or area must be ${MAX_SEARCH_LENGTH} characters or fewer.`
      )
      return
    }

    setValidationError('')
    onSearch({ query: trimmedQuery, location: trimmedLocation })
  }

  return (
    <section
      aria-labelledby="find-boarding-heading"
      className="border-b border-surface-border bg-brand-light/70"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
            StayFinder Directory
          </p>
          <h1
            id="find-boarding-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl"
          >
            Find Your Perfect Boarding Place
          </h1>
          <p className="mt-3 text-base leading-relaxed text-text-secondary sm:text-lg">
            Discover comfortable and affordable boarding houses near your
            university or workplace.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          role="search"
          aria-label="Search boarding houses"
          className="mt-8 rounded-2xl border border-surface-border bg-surface-card p-3 shadow-sm sm:p-4"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center md:gap-0">
            <div className="relative md:col-span-5 md:pr-3">
              <label htmlFor="search-boarding-name" className="sr-only">
                Boarding house name
              </label>
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-text-secondary" />
              <input
                id="search-boarding-name"
                name="query"
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  if (validationError) setValidationError('')
                }}
                placeholder="Search by boarding house name"
                autoComplete="off"
                className="w-full rounded-xl border border-surface-border bg-surface-page py-3 pr-4 pl-11 text-sm text-text-main placeholder:text-text-secondary transition-colors focus:border-brand-primary focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 md:border-transparent md:bg-transparent md:focus:border-surface-border"
              />
            </div>

            <div className="relative md:col-span-5 md:border-l md:border-surface-border md:px-3">
              <label htmlFor="search-location" className="sr-only">
                City or area
              </label>
              <MapPinIcon className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-text-secondary md:left-6" />
              <input
                id="search-location"
                name="location"
                type="text"
                value={location}
                onChange={(event) => {
                  setLocation(event.target.value)
                  if (validationError) setValidationError('')
                }}
                placeholder="City or area (e.g., Malabe, Colombo)"
                autoComplete="off"
                className="w-full rounded-xl border border-surface-border bg-surface-page py-3 pr-4 pl-11 text-sm text-text-main placeholder:text-text-secondary transition-colors focus:border-brand-primary focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-brand-primary/20 md:border-transparent md:bg-transparent md:focus:border-surface-border"
              />
            </div>

            <div className="md:col-span-2 md:pl-2">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 cursor-pointer"
              >
                <SearchIcon className="h-4 w-4" />
                Search
              </button>
            </div>
          </div>

          {validationError && (
            <p
              role="alert"
              className="mt-3 px-2 text-sm font-medium text-rose-600"
            >
              {validationError}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
