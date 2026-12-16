import type { Destination } from '../data/destinations';
import type { Filter } from '../lib/filter';
import type { Trip } from '../lib/trip';
import DestinationCard from './DestinationCard';
import DestinationFilter from './DestinationFilter';

interface DestinationListProps {
  destinations: readonly Destination[];
  filter: Filter;
  onFilter: (filter: Filter) => void;
  trip: Trip;
  onAdd: (id: string) => void;
}

export default function DestinationList({ destinations, filter, onFilter, trip, onAdd }: DestinationListProps) {
  return (
    <section className="destinations" aria-labelledby="destinations-heading">
      <h2 id="destinations-heading">Destinations</h2>
      <DestinationFilter selected={filter} onSelect={onFilter} />
      <ul className="destinations__grid">
        {destinations.map((destination) => (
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
