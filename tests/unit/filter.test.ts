import { describe, expect, it } from 'vitest';
import { DESTINATIONS } from '../../src/data/destinations';
import { FILTERS, filterDestinations, type Filter } from '../../src/lib/filter';

const names = (filter: Filter) => filterDestinations(DESTINATIONS, filter).map((destination) => destination.name);

describe('destination filter', () => {
  it('offers the choices in order', () => {
    expect(FILTERS).toEqual(['All', 'City', 'Coast', 'History', 'Mountains']);
  });

  it.each<[Filter, string[]]>([
    ['All', ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa']],
    ['City', ['Nicosia']],
    ['Coast', ['Larnaca', 'Limassol', 'Ayia Napa']],
    ['History', ['Paphos']],
    ['Mountains', ['Troodos']],
  ])('%s shows its destinations in their usual order', (filter, expected) => {
    expect(names(filter)).toEqual(expected);
  });
});
