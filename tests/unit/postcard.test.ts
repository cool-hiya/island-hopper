import { describe, expect, it } from 'vitest';
import { findDestination } from '../../src/data/destinations';
import { postcardText, writePostcard } from '../../src/lib/postcard';

function stops(...ids: string[]) {
  return ids.map((id) => findDestination(id)!);
}

describe('writePostcard', () => {
  it('writes the example postcard for Nicosia, Troodos and Paphos', () => {
    const postcard = writePostcard(stops('nicosia', 'troodos', 'paphos'));
    expect(postcardText(postcard)).toBe(
      ['Greetings from Cyprus!', 'Nicosia → Troodos → Paphos', '🏙️⛰️🏛️', '3 stops, 0 regrets.'].join('\n'),
    );
  });

  it('keeps the trip order', () => {
    const postcard = writePostcard(stops('paphos', 'nicosia'));
    expect(postcard.route).toBe('Paphos → Nicosia');
    expect(postcard.emojis).toBe('🏛️🏙️');
  });

  it('uses the singular sign-off for one stop', () => {
    const postcard = writePostcard(stops('larnaca'));
    expect(postcard.route).toBe('Larnaca');
    expect(postcard.signOff).toBe('1 stop, 0 regrets.');
  });
});
