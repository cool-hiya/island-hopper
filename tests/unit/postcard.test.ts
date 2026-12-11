import { describe, expect, it } from 'vitest';
import { findDestination } from '../../src/data/destinations';
import { postcardText, writePostcard } from '../../src/lib/postcard';

const stops = (...ids: string[]) => ids.map((id) => findDestination(id)!);

describe('writePostcard', () => {
  it('writes the example postcard from the spec, line by line', () => {
    expect(postcardText(writePostcard(stops('nicosia', 'troodos', 'paphos')))).toBe(
      'Greetings from Cyprus!\nNicosia → Troodos → Paphos\n🏙️⛰️🏛️\n3 stops, 0 regrets.',
    );
  });

  it('says "1 stop" for a one-stop trip', () => {
    expect(writePostcard(stops('larnaca'))).toMatchObject({ route: 'Larnaca', signOff: '1 stop, 0 regrets.' });
  });
});
