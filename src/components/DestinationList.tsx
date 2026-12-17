import type { Category, Destination } from '../data/destinations';
import type { Trip } from '../lib/trip';
import DestinationCard from './DestinationCard';

export type Filter = 'All' | Category;

const FILTERS: readonly Filter[] = ['All', 'City', 'Coast', 'History', 'Mountains'];

interface DestinationListProps {
  destinations: readonly Destination[];
  trip: Trip;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onAdd: (id: string) => void;
}

export default function DestinationList({ destinations, trip, filter, onFilterChange, onAdd }: DestinationListProps) {
  const shown = filter === 'All' ? destinations : destinations.filter((destination) => destination.category === filter);

  return (
    <section className="destinations" aria-labelledby="destinations-heading">
      <h2 id="destinations-heading">Destinations</h2>
      <div className="filter" role="group" aria-label="Filter destinations by type">
        {FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            className={`button filter__button${option === filter ? ' filter__button--selected' : ''}`}
            aria-pressed={option === filter}
            onClick={() => onFilterChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <ul className="destinations__grid">
        {shown.map((destination) => (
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
