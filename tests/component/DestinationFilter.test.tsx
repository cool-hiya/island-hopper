import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';

const ALL_NAMES = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return { user };
}

function choices() {
  return within(screen.getByRole('group', { name: 'Filter destinations by type' })).getAllByRole('button');
}

function choice(name: string) {
  return screen.getByRole('button', { name });
}

function selected() {
  return choices()
    .filter((button) => button.getAttribute('aria-pressed') === 'true')
    .map((button) => button.textContent);
}

function shownNames() {
  return within(screen.getByRole('region', { name: 'Destinations' }))
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);
}

function tripStops() {
  return within(screen.getByRole('region', { name: 'My Trip' }))
    .queryAllByRole('button', { name: /^Remove .+ from My Trip$/ })
    .map((button) => button.getAttribute('aria-label')?.replace(/^Remove (.+) from My Trip$/, '$1'));
}

describe('Destination filter', () => {
  it('starts with All selected and all six destinations', () => {
    setup();
    expect(choices().map((button) => button.textContent)).toEqual(['All', 'City', 'Coast', 'History', 'Mountains']);
    expect(selected()).toEqual(['All']);
    expect(shownNames()).toEqual(ALL_NAMES);
  });

  it.each([
    ['City', ['Nicosia']],
    ['Coast', ['Larnaca', 'Limassol', 'Ayia Napa']],
    ['History', ['Paphos']],
    ['Mountains', ['Troodos']],
  ])('shows only the %s destinations', async (type, names) => {
    const { user } = setup();
    await user.click(choice(type));
    expect(selected()).toEqual([type]);
    expect(shownNames()).toEqual(names);
    // Filtered-out cards are gone, not just hidden from view.
    expect(screen.queryAllByRole('button', { name: /^Add .+ to My Trip$/, hidden: true })).toHaveLength(names.length);

    await user.click(choice(type));
    expect(selected()).toEqual([type]);
    expect(shownNames()).toEqual(names);
  });

  it('shows all six again, in their usual order, when All is chosen', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(choice('All'));
    expect(selected()).toEqual(['All']);
    expect(shownNames()).toEqual(ALL_NAMES);
  });

  it('leaves My Trip, the map and the status message alone', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    const map = screen.getByRole('img', { name: /^Map of Cyprus/ });
    const mapBefore = map.innerHTML;

    await user.click(choice('Coast'));

    expect(shownNames()).not.toContain('Nicosia');
    expect(tripStops()).toEqual(['Nicosia']);
    expect(map).toHaveAccessibleName('Map of Cyprus showing your trip: Nicosia.');
    expect(map.innerHTML).toBe(mapBefore);
    expect(screen.getByRole('status')).toHaveTextContent('Added Nicosia to My Trip.');

    await user.click(choice('All'));
    expect(screen.getByRole('button', { name: 'Nicosia is in My Trip' })).toBeInTheDocument();
  });

  it('keeps the filter when a destination is added', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));
    expect(tripStops()).toEqual(['Limassol']);
    expect(selected()).toEqual(['Coast']);
    expect(shownNames()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
  });

  it('keeps the filter when a stop is removed or the trip is reset', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));

    await user.click(screen.getByRole('button', { name: 'Remove Larnaca from My Trip' }));
    expect(tripStops()).toEqual(['Limassol']);
    expect(selected()).toEqual(['Coast']);

    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));
    expect(tripStops()).toEqual([]);
    expect(selected()).toEqual(['Coast']);
    expect(shownNames()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
  });
});
