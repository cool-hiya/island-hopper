import type { Category, Destination } from '../data/destinations';

export type CategoryChoice = Category | 'All';

export const CATEGORY_CHOICES: readonly CategoryChoice[] = ['All', 'City', 'Coast', 'History', 'Mountains'];

export function filterDestinations(
  destinations: readonly Destination[],
  choice: CategoryChoice,
): readonly Destination[] {
  return choice === 'All' ? destinations : destinations.filter((destination) => destination.category === choice);
}

/** The status message announced after a category is chosen. */
export function formatFilterStatus(choice: CategoryChoice, count: number): string {
  if (choice === 'All') return `Showing all ${count} destinations`;
  return `Showing ${count} ${choice} ${count === 1 ? 'destination' : 'destinations'}`;
}
