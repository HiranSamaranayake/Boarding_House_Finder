import { BoardingHouseCard } from './BoardingHouseCard'

export function BoardingHouseGrid({
  listings = [],
  favouriteIds = new Set(),
  onToggleFavourite,
}) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {listings.map((listing) => (
        <BoardingHouseCard
          key={listing.id}
          listing={listing}
          isFavourite={favouriteIds.has(listing.id)}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </div>
  )
}
