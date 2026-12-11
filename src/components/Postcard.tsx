import type { Postcard as PostcardLines } from '../lib/postcard';

interface PostcardProps {
  postcard: PostcardLines;
  onCopy: () => void;
}

export default function Postcard({ postcard, onCopy }: PostcardProps) {
  return (
    <section className="postcard" aria-labelledby="postcard-heading">
      <h3 id="postcard-heading" className="postcard__heading">
        {postcard.heading}
      </h3>
      <p>{postcard.route}</p>
      {/* Decorative: the route line already names every stop. */}
      <p aria-hidden="true">{postcard.emojis}</p>
      <p>{postcard.signOff}</p>
      <button type="button" className="button postcard__copy" onClick={onCopy}>
        Copy postcard
      </button>
    </section>
  );
}
