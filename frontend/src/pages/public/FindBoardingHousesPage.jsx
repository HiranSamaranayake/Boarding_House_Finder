import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchHero } from '../../components/boarding/SearchHero'
import { BuildingIcon, CloseIcon, SlidersIcon } from '../../components/common/Icons'

const UPCOMING_FILTERS = [
  'Location',
  'Minimum & Maximum Price',
  'Room Type',
  'Facilities',
  'Availability',
]

export function FindBoardingHousesPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const activeQuery = searchParams.get('q') || ''
  const activeLocation = searchParams.get('location') || ''
  const hasActiveSearch = Boolean(activeQuery || activeLocation)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Find Boarding Houses — StayFinder'
    return () => {
      document.title = previousTitle
    }
  }, [])

  const handleSearch = ({ query, location }) => {
    const nextParams = new URLSearchParams()
    if (query) nextParams.set('q', query)
    if (location) nextParams.set('location', location)
    setSearchParams(nextParams)
  }

  const removeSearchParam = (key) => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete(key)
    setSearchParams(nextParams)
  }

  const clearSearch = () => {
    setSearchParams({})
  }

  return (
    <div className="min-h-full">
      <SearchHero
        key={`${activeQuery}::${activeLocation}`}
        initialQuery={activeQuery}
        initialLocation={activeLocation}
        onSearch={handleSearch}
      />

      <section
        aria-labelledby="results-section-heading"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <aside
            aria-label="Filters panel"
            className="w-full shrink-0 lg:w-72"
          >
            <div className="rounded-2xl border border-surface-border bg-surface-card p-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-surface-border pb-4">
                <div className="flex items-center gap-2">
                  <SlidersIcon className="h-4 w-4 text-brand-primary" />
                  <h2 className="text-sm font-semibold text-text-main">
                    Filters
                  </h2>
                </div>
                <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-xs font-medium text-brand-primary">
                  Day 3
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                Refine your search using advanced filters once the filter
                controls are added.
              </p>

              <ul className="mt-4 space-y-2.5 border-t border-surface-border pt-4">
                {UPCOMING_FILTERS.map((label) => (
                  <li
                    key={label}
                    className="flex items-center gap-2.5 text-sm text-text-secondary"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-brand-primary/50"
                      aria-hidden="true"
                    />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-3 border-b border-surface-border pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2
                  id="results-section-heading"
                  className="text-xl font-semibold tracking-tight text-text-main"
                >
                  Boarding Houses
                </h2>
                <p className="mt-0.5 text-sm text-text-secondary">
                  {hasActiveSearch
                    ? 'Showing current search criteria.'
                    : 'Search by name, city, or area to discover available rooms.'}
                </p>
              </div>
            </div>

            {hasActiveSearch && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {activeQuery && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-brand-light px-3 py-1 text-xs font-medium text-brand-dark">
                    Name: {activeQuery}
                    <button
                      type="button"
                      onClick={() => removeSearchParam('q')}
                      aria-label={`Remove name filter ${activeQuery}`}
                      className="rounded-full p-0.5 text-brand-primary transition-colors hover:bg-blue-100 cursor-pointer"
                    >
                      <CloseIcon className="h-3.5 w-3.5" />
                    </button>
                  </span>
                )}
                {activeLocation && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-brand-light px-3 py-1 text-xs font-medium text-brand-dark">
                    Location: {activeLocation}
                    <button
                      type="button"
                      onClick={() => removeSearchParam('location')}
                      aria-label={`Remove location filter ${activeLocation}`}
                      className="rounded-full p-0.5 text-brand-primary transition-colors hover:bg-blue-100 cursor-pointer"
                    >
                      <CloseIcon className="h-3.5 w-3.5" />
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={clearSearch}
                  className="ml-1 text-xs font-medium text-text-secondary underline-offset-2 transition-colors hover:text-brand-primary hover:underline cursor-pointer"
                >
                  Clear search
                </button>
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-dashed border-surface-border bg-surface-card px-6 py-16 text-center shadow-xs">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                <BuildingIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-text-main">
                Listing results layout ready
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                {hasActiveSearch
                  ? 'Your search parameters are captured in the URL. Boarding house cards and live Spring Boot API results will populate here in the upcoming milestones.'
                  : 'The Find Boarding Houses page structure is set up. Responsive listing cards will be added next, followed by advanced filters and live PostgreSQL API integration.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
