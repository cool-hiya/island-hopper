import type { Destination } from '../data/destinations';
import { FILTERS, type Filter } from '../lib/filter';
import type { Trip } from '../lib/trip';
import DestinationCard from './DestinationCard';

interface DestinationListProps {
  destinations: readonly Destination[];
  trip: Trip;
  onAdd: (id: string) => void;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
}

export default function DestinationList({ destinations, trip, onAdd, filter, onFilterChange }: DestinationListProps) {
  return (
    <section className="destinations" aria-labelledby="destinations-heading">
      <h2 id="destinations-heading">Destinations</h2>
      <div className="filter" role="group" aria-label="Filter destinations by type">
        {FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            className={`filter__option${option === filter ? ' filter__option--selected' : ''}`}
            aria-pressed={option === filter}
            onClick={() => onFilterChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <ul className="destinations__grid">
        {destinations
          .filter((destination) => filter === 'All' || destination.category === filter)
          .map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              inTrip={trip.includes(destination.id)}
              onAdd={onAdd}
            />
          ))}
      </ul>
    </section>
  );
}
