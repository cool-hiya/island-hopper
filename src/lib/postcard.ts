import { findDestination } from '../data/destinations';
import type { Trip } from './trip';

export interface Postcard {
  heading: string;
  route: string;
  emojis: string;
  signOff: string;
}

/** Derives the postcard from the current trip. It has no state of its own. */
export function buildPostcard(trip: Trip): Postcard {
  const stops = trip.flatMap((id) => {
    const destination = findDestination(id);
    return destination ? [destination] : [];
  });
  return {
    heading: 'Greetings from Cyprus!',
    route: stops.map((stop) => stop.name).join(' → '),
    emojis: stops.map((stop) => stop.emoji).join(''),
    signOff: `${stops.length} ${stops.length === 1 ? 'stop' : 'stops'}, 0 regrets.`,
  };
}

/** The postcard as plain text, one line per part, for the clipboard. */
export function postcardText(postcard: Postcard): string {
  return [postcard.heading, postcard.route, postcard.emojis, postcard.signOff].join('\n');
}
