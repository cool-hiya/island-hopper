import type { ReactNode } from 'react';
import type { Destination } from '../data/destinations';
import type { Trip } from '../lib/trip';
import DestinationCard from './DestinationCard';

interface DestinationListProps {
  destinations: readonly Destination[];
  trip: Trip;
  onAdd: (id: string) => void;
  /** Controls shown between the heading and the list. */
  children?: ReactNode;
}

export default function DestinationList({ destinations, trip, onAdd, children }: DestinationListProps) {
  return (
    <section className="destinations" aria-labelledby="destinations-heading">
      <h2 id="destinations-heading">Destinations</h2>
      {children}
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
