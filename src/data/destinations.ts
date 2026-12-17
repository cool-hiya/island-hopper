export type Category = 'City' | 'Coast' | 'History' | 'Mountains';

/** The filter choices offered above the destination list, in display order. */
export const FILTERS = ['All', 'City', 'Coast', 'History', 'Mountains'] as const;
export type DestinationFilter = (typeof FILTERS)[number];

export interface Destination {
  /** Stable identifier used for persistence. Never change an existing ID. */
  id: string;
  name: string;
  category: Category;
  description: string;
  /** Decorative emoji rendered locally. */
  emoji: string;
  /** Text alternative describing the emoji. */
  emojiLabel: string;
  /** Approximate location, used to place the destination on the trip map. */
  coordinates: { lat: number; lon: number };
}

export const DESTINATIONS: readonly Destination[] = [
  {
    id: 'nicosia',
    name: 'Nicosia',
    category: 'City',
    description: 'Wander the old town inside its Venetian walls and browse busy little streets.',
    emoji: '🏙️',
    emojiLabel: 'City buildings',
    coordinates: { lat: 35.17, lon: 33.36 },
  },
  {
    id: 'larnaca',
    name: 'Larnaca',
    category: 'Coast',
    description: 'Stroll the palm-lined seafront and look out for flamingos on the salt lake.',
    emoji: '🦩',
    emojiLabel: 'Flamingo',
    coordinates: { lat: 34.92, lon: 33.63 },
  },
  {
    id: 'limassol',
    name: 'Limassol',
    category: 'Coast',
    description: 'Walk the marina, explore the castle and enjoy a long promenade by the sea.',
    emoji: '⛵',
    emojiLabel: 'Sailing boat',
    coordinates: { lat: 34.68, lon: 33.04 },
  },
  {
    id: 'paphos',
    name: 'Paphos',
    category: 'History',
    description: 'Discover ancient mosaics, tombs and a harbour fort full of stories.',
    emoji: '🏛️',
    emojiLabel: 'Ancient columns',
    coordinates: { lat: 34.77, lon: 32.42 },
  },
  {
    id: 'troodos',
    name: 'Troodos',
    category: 'Mountains',
    description: 'Breathe pine-scented air on cool mountain trails and visit hillside villages.',
    emoji: '⛰️',
    emojiLabel: 'Mountain',
    coordinates: { lat: 34.93, lon: 32.88 },
  },
  {
    id: 'ayia-napa',
    name: 'Ayia Napa',
    category: 'Coast',
    description: 'Swim in clear water and walk the sea caves along the rocky coastline.',
    emoji: '🏖️',
    emojiLabel: 'Beach with umbrella',
    coordinates: { lat: 34.99, lon: 34.00 },
  },
];

export function findDestination(id: string): Destination | undefined {
  return DESTINATIONS.find((destination) => destination.id === id);
}
