import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BoardingHouseGrid } from '../../components/boarding/BoardingHouseGrid'
import { SearchHero } from '../../components/boarding/SearchHero'
import {
  BuildingIcon,
  CloseIcon,
  InfoIcon,
  SlidersIcon,
} from '../../components/common/Icons'
import { TEMP_PREVIEW_LISTINGS } from '../../utils/tempPreviewListings'

const UPCOMING_FILTERS = [
  'Location',
  'Minimum & Maximum Price',
  'Room Type',
  'Facilities',
  'Availability',
]

export function FindBoardingHousesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  // Temporary local UI toggle state for Day 2 preview (replaced by backend API on Day 8)
  const [favouriteIds, setFavouriteIds] = useState(() => new Set())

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

  // Temporary Day 2 UI preview filtering (replaced by Spring Boot API query on Day 7)
  const visibleListings = useMemo(() => {
    const normalizedQuery = activeQuery.trim().toLowerCase()
    const normalizedLocation = activeLocation.trim().toLowerCase()

    return TEMP_PREVIEW_LISTINGS.filter((listing) => {
      if (
        listing.status !== 'APPROVED' ||
        listing.availability !== 'AVAILABLE'
      ) {
        return false
      }

      const matchesQuery =
        !normalizedQuery ||
        listing.name.toLowerCase().includes(normalizedQuery)
      const matchesLocation =
        !normalizedLocation ||
        listing.location.toLowerCase().includes(normalizedLocation) ||
        listing.address.toLowerCase().includes(normalizedLocation)

      return matchesQuery && matchesLocation
    })
  }, [activeQuery, activeLocation])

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

  const handleToggleFavourite = (listingId) => {
    setFavouriteIds((prev) => {
      const next = new Set(prev)
      if (next.has(listingId)) {
        next.delete(listingId)
      } else {
        next.add(listingId)
      }
      return next
    })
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
            className="w-full shrink-0 lg:sticky lg:top-24 lg:w-72"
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
                Refine results by location, price range, room type, facilities,
                and availability once filter controls are added.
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
            <div className="flex flex-col gap-3 border-b border-surface-border pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="results-section-heading"
                  className="text-xl font-semibold tracking-tight text-text-main"
                >
                  Boarding Houses
                </h2>
                <p className="mt-0.5 text-sm text-text-secondary">
                  {visibleListings.length}{' '}
                  {visibleListings.length === 1
                    ? 'available boarding house'
                    : 'available boarding houses'}
                  {hasActiveSearch ? ' matching your search' : ''}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-blue-200/80 bg-brand-light/70 px-4 py-3 text-xs leading-relaxed text-brand-dark">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
              <p>
                <span className="font-semibold">Demo UI preview:</span>{' '}
                Displaying temporary fictional Sri Lankan listings to review the
                card layout. Live PostgreSQL data via Spring Boot REST APIs
                connects on Day 7.
              </p>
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

            <div className="mt-6">
              {visibleListings.length > 0 ? (
                <BoardingHouseGrid
                  listings={visibleListings}
                  favouriteIds={favouriteIds}
                  onToggleFavourite={handleToggleFavourite}
                />
              ) : (
                <div className="rounded-2xl border border-dashed border-surface-border bg-surface-card px-6 py-16 text-center shadow-xs">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                    <BuildingIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-text-main">
                    No boarding houses found
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
                    No available demo listings matched your current search. Try
                    a different boarding house name or city.
                  </p>
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="mt-5 inline-flex items-center rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark cursor-pointer"
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
