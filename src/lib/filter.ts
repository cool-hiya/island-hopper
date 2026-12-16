import type { Category, Destination } from '../data/destinations';

export type Filter = 'All' | Category;

/** The filter choices, in the order they are offered. */
export const FILTERS: readonly Filter[] = ['All', 'City', 'Coast', 'History', 'Mountains'];

export function filterDestinations(destinations: readonly Destination[], filter: Filter): readonly Destination[] {
  if (filter === 'All') return destinations;
  return destinations.filter((destination) => destination.category === filter);
}
