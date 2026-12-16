import { useState } from 'react';
import type { Category, Destination } from '../data/destinations';
import type { Trip } from '../lib/trip';
import DestinationCard from './DestinationCard';

type Filter = Category | 'All';

const FILTERS: readonly Filter[] = ['All', 'City', 'Coast', 'History', 'Mountains'];

interface DestinationListProps {
  destinations: readonly Destination[];
  trip: Trip;
  onAdd: (id: string) => void;
}

export default function DestinationList({ destinations, trip, onAdd }: DestinationListProps) {
  // Deliberately not saved: every visit starts with All.
  const [filter, setFilter] = useState<Filter>('All');
  const shown = destinations.filter((destination) => filter === 'All' || destination.category === filter);

  return (
    <section className="destinations" aria-labelledby="destinations-heading">
      <h2 id="destinations-heading">Destinations</h2>
      <div className="filter" role="group" aria-label="Filter destinations by type">
        {FILTERS.map((choice) => (
          <button
            key={choice}
            type="button"
            className="button filter__choice"
            aria-pressed={choice === filter}
            onClick={() => setFilter(choice)}
          >
            {choice}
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
