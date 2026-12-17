import { useState } from 'react';
import type { Category, Destination } from '../data/destinations';
import type { Trip } from '../lib/trip';
import DestinationCard from './DestinationCard';

interface DestinationListProps {
  destinations: readonly Destination[];
  trip: Trip;
  onAdd: (id: string) => void;
}

type Filter = 'All' | Category;

const FILTERS: readonly Filter[] = ['All', 'City', 'Coast', 'History', 'Mountains'];

export default function DestinationList({ destinations, trip, onAdd }: DestinationListProps) {
  // The filter only lasts while the page is open, so it is not saved.
  const [filter, setFilter] = useState<Filter>('All');
  const shown = filter === 'All' ? destinations : destinations.filter((destination) => destination.category === filter);

  return (
    <section className="destinations" aria-labelledby="destinations-heading">
      <h2 id="destinations-heading">Destinations</h2>
      <div className="filter" role="group" aria-label="Filter destinations by type">
        {FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            className="filter__button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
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
