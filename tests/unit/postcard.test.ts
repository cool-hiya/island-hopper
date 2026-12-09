import { describe, expect, it } from 'vitest';
import { buildPostcard, postcardText } from '../../src/lib/postcard';

describe('buildPostcard', () => {
  it('lists stops, emojis and sign-off in trip order', () => {
    const postcard = buildPostcard(['nicosia', 'troodos', 'paphos']);
    expect(postcardText(postcard)).toBe(
      'Greetings from Cyprus!\nNicosia → Troodos → Paphos\n🏙️⛰️🏛️\n3 stops, 0 regrets.',
    );
  });

  it('uses the singular for one stop', () => {
    expect(buildPostcard(['paphos']).signOff).toBe('1 stop, 0 regrets.');
  });

  it('follows the trip order and ignores unknown ids', () => {
    expect(buildPostcard(['paphos', 'nope', 'nicosia']).route).toBe('Paphos → Nicosia');
  });
});
