import { buildPostcard, postcardText } from '../lib/postcard';
import type { Trip } from '../lib/trip';

interface PostcardProps {
  trip: Trip;
  onCopy: (text: string) => void;
}

export default function Postcard({ trip, onCopy }: PostcardProps) {
  const postcard = buildPostcard(trip);
  return (
    <section className="postcard" aria-labelledby="postcard-heading">
      <h3 id="postcard-heading" className="postcard__heading">
        {postcard.heading}
      </h3>
      <p className="postcard__route">{postcard.route}</p>
      <p className="postcard__emojis" aria-hidden="true">
        {postcard.emojis}
      </p>
      <p className="postcard__signoff">{postcard.signOff}</p>
      <button type="button" className="button" onClick={() => onCopy(postcardText(postcard))}>
        Copy postcard
      </button>
    </section>
  );
}
