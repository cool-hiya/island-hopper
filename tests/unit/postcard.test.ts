import { describe, expect, it } from 'vitest';
import { postcardLines, postcardText } from '../../src/lib/postcard';

const nicosia = { name: 'Nicosia', emoji: '🏙️' };
const troodos = { name: 'Troodos', emoji: '⛰️' };
const paphos = { name: 'Paphos', emoji: '🏛️' };

describe('postcardText', () => {
  it('writes the heading, route, emojis and sign-off in trip order', () => {
    expect(postcardText(postcardLines([nicosia, troodos, paphos]))).toBe(
      'Greetings from Cyprus!\nNicosia → Troodos → Paphos\n🏙️⛰️🏛️\n3 stops, 0 regrets.',
    );
  });

  it('uses the singular for one stop', () => {
    expect(postcardLines([paphos]).signOff).toBe('1 stop, 0 regrets.');
    expect(postcardLines([paphos]).route).toBe('Paphos');
  });
});
