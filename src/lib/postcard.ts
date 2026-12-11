import type { Destination } from '../data/destinations';
import { formatStopCount } from './trip';

/** The postcard, one string per line. It is derived from the stops and never stored. */
export interface Postcard {
  heading: string;
  route: string;
  emojis: string;
  signOff: string;
}

export function writePostcard(stops: readonly Pick<Destination, 'name' | 'emoji'>[]): Postcard {
  return {
    heading: 'Greetings from Cyprus!',
    route: stops.map((stop) => stop.name).join(' → '),
    emojis: stops.map((stop) => stop.emoji).join(''),
    signOff: `${formatStopCount(stops.length)}, 0 regrets.`,
  };
}

export function postcardText({ heading, route, emojis, signOff }: Postcard): string {
  return [heading, route, emojis, signOff].join('\n');
}
