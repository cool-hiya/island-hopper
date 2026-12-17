import { FILTERS, type Destination, type DestinationFilter as Filter } from '../data/destinations';
import type { Trip } from '../lib/trip';
import DestinationCard from './DestinationCard';
import DestinationFilter from './DestinationFilter';

interface DestinationListProps {
  destinations: readonly Destination[];
  trip: Trip;
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onAdd: (id: string) => void;
}

export default function DestinationList({ destinations, trip, filter, onFilterChange, onAdd }: DestinationListProps) {
  return (
    <section className="destinations" aria-labelledby="destinations-heading">
      <h2 id="destinations-heading">Destinations</h2>
      <DestinationFilter options={FILTERS} selected={filter} onSelect={onFilterChange} />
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
