import { findDestination } from '../data/destinations';
import { postcardLines, postcardText } from '../lib/postcard';
import type { Trip } from '../lib/trip';

interface PostcardProps {
  trip: Trip;
  onCopy: (text: string) => void;
}

export default function Postcard({ trip, onCopy }: PostcardProps) {
  const lines = postcardLines(trip.flatMap((id) => findDestination(id) ?? []));

  return (
    <section className="postcard" aria-labelledby="postcard-heading">
      <h3 id="postcard-heading">{lines.heading}</h3>
      <p>{lines.route}</p>
      {/* Decorative: the line above already names every stop. */}
      <p aria-hidden="true">{lines.emojis}</p>
      <p>{lines.signOff}</p>
      <button type="button" className="button" onClick={() => onCopy(postcardText(lines))}>
        Copy postcard
      </button>
    </section>
  );
}
