import { useEffect, useRef } from 'react';
import { findDestination } from '../data/destinations';
import { postcardText, writePostcard, type PostcardStop } from '../lib/postcard';
import type { Trip } from '../lib/trip';

interface PostcardProps {
  trip: Trip;
  onCopy: (text: string) => void;
}

export default function Postcard({ trip, onCopy }: PostcardProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Take keyboard and screen reader users straight to the postcard when it opens.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const stops: PostcardStop[] = trip.map((id) => findDestination(id)).filter((stop) => stop !== undefined);
  const postcard = writePostcard(stops);

  return (
    <section className="postcard" aria-labelledby="postcard-heading">
      <h3 id="postcard-heading" ref={headingRef} tabIndex={-1} className="postcard__heading">
        {postcard.heading}
      </h3>
      <p className="postcard__route">{postcard.route}</p>
      {/* Decoration: the route line above already names every stop. */}
      <p className="postcard__emojis" aria-hidden="true">
        {postcard.emojis}
      </p>
      <p className="postcard__signoff">{postcard.signOff}</p>
      <button type="button" className="button button--primary button--wide" onClick={() => onCopy(postcardText(postcard))}>
        Copy postcard
      </button>
    </section>
  );
}
