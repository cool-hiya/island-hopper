import { describe, expect, it } from 'vitest';
import { DESTINATIONS } from '../../src/data/destinations';
import { CATEGORY_CHOICES, filterDestinations, formatFilterStatus } from '../../src/lib/filter';

describe('category filter', () => {
  it('returns exactly the destinations of each choice', () => {
    const names = CATEGORY_CHOICES.map((choice) => filterDestinations(DESTINATIONS, choice).map((d) => d.name));
    expect(names).toEqual([
      ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'],
      ['Nicosia'],
      ['Larnaca', 'Limassol', 'Ayia Napa'],
      ['Paphos'],
      ['Troodos'],
    ]);
  });

  it('words the status for one, several and all', () => {
    expect(formatFilterStatus('City', 1)).toBe('Showing 1 City destination');
    expect(formatFilterStatus('Coast', 3)).toBe('Showing 3 Coast destinations');
    expect(formatFilterStatus('All', 6)).toBe('Showing all 6 destinations');
  });
});
