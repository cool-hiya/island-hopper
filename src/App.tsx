import { useEffect, useState } from 'react';
import CategoryFilter from './components/CategoryFilter';
import DestinationList from './components/DestinationList';
import Header from './components/Header';
import TripPanel from './components/TripPanel';
import { DESTINATIONS, findDestination } from './data/destinations';
import { filterDestinations, formatFilterStatus, type CategoryChoice } from './lib/filter';
import { loadTrip, saveTrip } from './lib/storage';
import { addStop, moveStop, removeStop, type Direction, type Trip } from './lib/trip';

const KNOWN_IDS = DESTINATIONS.map((destination) => destination.id);

function nameOf(id: string): string {
  return findDestination(id)?.name ?? id;
}

export default function App() {
  const [trip, setTrip] = useState<Trip>(() => loadTrip(KNOWN_IDS));
  const [status, setStatus] = useState('');
  // Deliberately not saved: a reload goes back to All.
  const [category, setCategory] = useState<CategoryChoice>('All');

  useEffect(() => {
    saveTrip(trip);
  }, [trip]);

  const handleAdd = (id: string) => {
    if (trip.includes(id)) return;
    setTrip(addStop(trip, id));
    setStatus(`Added ${nameOf(id)} to My Trip.`);
  };

  const handleRemove = (id: string) => {
    setTrip(removeStop(trip, id));
    setStatus(`Removed ${nameOf(id)} from My Trip.`);
  };

  const handleMove = (id: string, direction: Direction) => {
    const next = moveStop(trip, id, direction);
    if (next === trip) return;
    setTrip(next);
    setStatus(`Moved ${nameOf(id)} to stop ${next.indexOf(id) + 1} of ${next.length}.`);
  };

  const handleReset = () => {
    setTrip([]);
    setStatus('Trip reset. All stops removed.');
  };

  const handleChooseCategory = (choice: CategoryChoice) => {
    if (choice === category) return;
    setCategory(choice);
    setStatus(formatFilterStatus(choice, filterDestinations(DESTINATIONS, choice).length));
  };

  return (
    <>
      <a className="skip-link" href="#trip-heading">
        Skip to My Trip
      </a>
      <Header />
      <main className="layout">
        <DestinationList destinations={filterDestinations(DESTINATIONS, category)} trip={trip} onAdd={handleAdd}>
          <CategoryFilter chosen={category} onChoose={handleChooseCategory} />
        </DestinationList>
        <TripPanel trip={trip} status={status} onRemove={handleRemove} onMove={handleMove} onReset={handleReset} />
      </main>
      <footer className="site-footer">
        <p>Island Hopper is a practice app. Your trip is saved only in this browser.</p>
      </footer>
    </>
  );
}
