import { useState } from 'react'
import { Link } from 'react-router-dom'
import { buildImageUrl, formatPrice } from '../../utils/formatters'
import {
  ArrowRightIcon,
  BedIcon,
  HeartIcon,
  ImageIcon,
  MapPinIcon,
} from '../common/Icons'

const MAX_VISIBLE_FACILITIES = 3

export function BoardingHouseCard({
  listing,
  isFavourite = false,
  onToggleFavourite,
}) {
  const [imageError, setImageError] = useState(false)

  const {
    id,
    name,
    location,
    address,
    price,
    roomType,
    availability,
    facilities = [],
    imageUrl,
  } = listing

  const isAvailable =
    String(availability || '').toUpperCase() === 'AVAILABLE'
  const resolvedImageUrl = buildImageUrl(imageUrl)
  const visibleFacilities = facilities.slice(0, MAX_VISIBLE_FACILITIES)
  const remainingFacilityCount = Math.max(
    0,
    facilities.length - MAX_VISIBLE_FACILITIES
  )

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {resolvedImageUrl && !imageError ? (
          <img
            src={resolvedImageUrl}
            alt={`${name} in ${location}`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-brand-light/60 text-text-secondary">
            <ImageIcon className="h-9 w-9 text-brand-primary/50" />
            <span className="text-xs font-medium">No photo available</span>
          </div>
        )}

        <div className="absolute top-3 left-3">
          <span
            className={[
              'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow-xs backdrop-blur-sm',
              isAvailable
                ? 'bg-white/95 text-emerald-700'
                : 'bg-white/95 text-rose-700',
            ].join(' ')}
          >
            <span
              className={[
                'h-1.5 w-1.5 rounded-full',
                isAvailable ? 'bg-emerald-500' : 'bg-rose-500',
              ].join(' ')}
              aria-hidden="true"
            />
            {isAvailable ? 'Available' : 'Unavailable'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleFavourite?.(id)}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${name} from favourites`
              : `Add ${name} to favourites`
          }
          title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className={[
            'absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-xs backdrop-blur-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2',
            isFavourite
              ? 'border-rose-200 bg-white text-rose-600 hover:bg-rose-50'
              : 'border-white/70 bg-white/90 text-text-secondary hover:bg-white hover:text-rose-600',
          ].join(' ')}
        >
          <HeartIcon className="h-4.5 w-4.5" filled={isFavourite} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-md bg-brand-light px-2.5 py-1 font-medium text-brand-primary">
            <BedIcon className="h-3.5 w-3.5" />
            {roomType}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-text-secondary">
            <MapPinIcon className="h-3.5 w-3.5 text-brand-primary/80" />
            {location}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-1 text-lg font-semibold tracking-tight text-text-main transition-colors group-hover:text-brand-primary">
          {name}
        </h3>

        <p className="mt-1 line-clamp-1 text-sm text-text-secondary">
          {address}
        </p>

        {facilities.length > 0 && (
          <ul
            aria-label={`Facilities at ${name}`}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {visibleFacilities.map((facility) => (
              <li
                key={facility}
                className="rounded-md border border-surface-border bg-surface-page px-2.5 py-1 text-xs font-medium text-text-main"
              >
                {facility}
              </li>
            ))}
            {remainingFacilityCount > 0 && (
              <li className="rounded-md border border-surface-border bg-surface-page px-2.5 py-1 text-xs font-medium text-text-secondary">
                +{remainingFacilityCount} more
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-surface-border pt-4">
            <div>
              <p className="text-xs font-medium text-text-secondary">
                Monthly Rent
              </p>
              <p className="mt-0.5 text-lg font-bold tracking-tight text-brand-dark">
                {formatPrice(price)}
                <span className="ml-1 text-xs font-medium text-text-secondary">
                  / month
                </span>
              </p>
            </div>

            <Link
              to={`/boarding/${id}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
            >
              View details
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
