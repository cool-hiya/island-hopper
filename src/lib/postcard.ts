import { formatStopCount } from './trip';

export interface PostcardStop {
  name: string;
  emoji: string;
}

export interface PostcardLines {
  heading: string;
  route: string;
  emojis: string;
  signOff: string;
}

/** The words of a postcard for the given stops, in trip order. */
export function postcardLines(stops: readonly PostcardStop[]): PostcardLines {
  return {
    heading: 'Greetings from Cyprus!',
    route: stops.map((stop) => stop.name).join(' → '),
    emojis: stops.map((stop) => stop.emoji).join(''),
    signOff: `${formatStopCount(stops.length)}, 0 regrets.`,
  };
}

/** The postcard as plain text, one line per part, ready for the clipboard. */
export function postcardText({ heading, route, emojis, signOff }: PostcardLines): string {
  return [heading, route, emojis, signOff].join('\n');
}
