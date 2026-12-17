import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return { user };
}

const destinations = () => screen.getByRole('region', { name: 'Destinations' });
const tripRegion = () => screen.getByRole('region', { name: 'My Trip' });
const filterGroup = () => screen.getByRole('group', { name: 'Filter destinations by type' });
const shown = () => within(destinations()).queryAllByRole('heading', { level: 3 }).map((h) => h.textContent);
const choose = (user: ReturnType<typeof userEvent.setup>, name: string) =>
  user.click(within(filterGroup()).getByRole('button', { name }));
const ALL = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];

describe('destination filter', () => {
  it('offers the five choices in order with All selected, showing all six (criteria 1, FR-1, FR-2)', () => {
    setup();
    const buttons = within(filterGroup()).getAllByRole('button');
    expect(buttons.map((b) => b.textContent)).toEqual(['All', 'City', 'Coast', 'History', 'Mountains']);
    expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'false', 'false', 'false']);
    expect(shown()).toEqual(ALL);
  });

  it('shows only the chosen type, in the usual order (criterion 2)', async () => {
    const { user } = setup();
    const expected: Record<string, string[]> = {
      Coast: ['Larnaca', 'Limassol', 'Ayia Napa'],
      City: ['Nicosia'],
      History: ['Paphos'],
      Mountains: ['Troodos'],
    };
    for (const [type, names] of Object.entries(expected)) {
      await choose(user, type);
      expect(shown()).toEqual(names);
      expect(within(filterGroup()).getByRole('button', { name: type })).toHaveAttribute('aria-pressed', 'true');
      expect(within(filterGroup()).getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'false');
      // Filtered-out cards are removed, so they are not reachable or read out.
      expect(within(destinations()).queryAllByRole('button', { name: /^Add .+ to My Trip$|is in My Trip$/ })).toHaveLength(names.length);
    }
  });

  it('shows all six again with All (criterion 3) and changes nothing when the selected choice is chosen again', async () => {
    const { user } = setup();
    await choose(user, 'Coast');
    await choose(user, 'Coast');
    expect(shown()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
    await choose(user, 'All');
    expect(shown()).toEqual(ALL);
  });

  it('keeps a hidden destination in My Trip and on the map (criterion 4)', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    await choose(user, 'Coast');
    expect(shown()).not.toContain('Nicosia');
    expect(within(tripRegion()).getByText('1 stop')).toBeInTheDocument();
    expect(within(tripRegion()).getByRole('button', { name: 'Remove Nicosia from My Trip' })).toBeInTheDocument();
    expect(within(tripRegion()).getByRole('img', { name: /^Map of Cyprus/ })).toHaveAccessibleName(
      'Map of Cyprus showing your trip: Nicosia.',
    );
    await choose(user, 'All');
    expect(screen.getByRole('button', { name: 'Nicosia is in My Trip' })).toBeInTheDocument();
  });

  it('keeps the filter when adding, removing and resetting (criteria 5, 6)', async () => {
    const { user } = setup();
    await choose(user, 'Coast');
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));
    expect(within(filterGroup()).getByRole('button', { name: 'Coast' })).toHaveAttribute('aria-pressed', 'true');
    expect(shown()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
    expect(within(tripRegion()).getByText('2 stops')).toBeInTheDocument();

    await user.click(within(tripRegion()).getByRole('button', { name: 'Remove Larnaca from My Trip' }));
    expect(within(filterGroup()).getByRole('button', { name: 'Coast' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));
    expect(within(filterGroup()).getByRole('button', { name: 'Coast' })).toHaveAttribute('aria-pressed', 'true');
    expect(shown()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
  });

  it('leaves a showing status message alone when the filter changes (FR-4)', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    await choose(user, 'Coast');
    expect(screen.getByRole('status')).toHaveTextContent('Added Paphos to My Trip.');
    await choose(user, 'All');
    expect(screen.getByRole('status')).toHaveTextContent('Added Paphos to My Trip.');
  });

  it('does not save the filter (FR-5)', async () => {
    const { user } = setup();
    await choose(user, 'Coast');
    expect(Object.keys(localStorage).join()).not.toMatch(/filter/i);
    expect(Object.values(localStorage).join()).not.toContain('Coast');
  });
});
