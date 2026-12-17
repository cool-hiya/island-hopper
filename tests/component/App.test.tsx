import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';
import { TRIP_STORAGE_KEY } from '../../src/lib/storage';

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return { user };
}

function tripRegion() {
  return screen.getByRole('region', { name: 'My Trip' });
}

/** Destination names in trip order, read from each stop's accessible Remove button. */
function tripStops() {
  return within(tripRegion())
    .queryAllByRole('button', { name: /^Remove .+ from My Trip$/ })
    .map((button) => button.getAttribute('aria-label')?.replace(/^Remove (.+) from My Trip$/, '$1'));
}

describe('Island Hopper', () => {
  it('shows the heading, subtitle and all six destinations', () => {
    setup();
    expect(screen.getByRole('heading', { level: 1, name: /Island Hopper/ })).toBeInTheDocument();
    expect(screen.getByText('Build a little Cyprus adventure.')).toBeInTheDocument();

    const destinations = screen.getByRole('region', { name: 'Destinations' });
    const names = within(destinations)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);
    expect(names).toEqual(['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa']);
    expect(within(destinations).getAllByRole('img')).toHaveLength(6);
  });

  it('starts with an empty trip and zero stops', () => {
    setup();
    expect(within(tripRegion()).getByText('0 stops')).toBeInTheDocument();
    expect(within(tripRegion()).getByText(/Your trip is empty/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Reset trip' })).not.toBeInTheDocument();
  });

  it('adds destinations, updates the stop count and announces the change', async () => {
    const { user } = setup();

    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    expect(within(tripRegion()).getByText('1 stop')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Added Paphos to My Trip.');

    await user.click(screen.getByRole('button', { name: 'Add Troodos to My Trip' }));
    expect(within(tripRegion()).getByText('2 stops')).toBeInTheDocument();
    expect(tripStops()).toEqual(['Paphos', 'Troodos']);
  });

  it('does not add the same destination twice', async () => {
    const { user } = setup();

    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    const added = screen.getByRole('button', { name: 'Paphos is in My Trip' });
    expect(added).toHaveAttribute('aria-disabled', 'true');

    await user.click(added);
    expect(tripStops()).toEqual(['Paphos']);
    expect(within(tripRegion()).getByText('1 stop')).toBeInTheDocument();
  });

  it('removes a destination from the trip', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));

    await user.click(screen.getByRole('button', { name: 'Remove Nicosia from My Trip' }));

    expect(tripStops()).toEqual(['Larnaca']);
    expect(within(tripRegion()).getByText('1 stop')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Removed Nicosia from My Trip.');
    expect(screen.getByRole('button', { name: 'Add Nicosia to My Trip' })).toBeInTheDocument();
  });

  it('reorders stops with Move up and Move down buttons', async () => {
    const { user } = setup();
    for (const name of ['Nicosia', 'Paphos', 'Troodos']) {
      await user.click(screen.getByRole('button', { name: `Add ${name} to My Trip` }));
    }

    expect(screen.getByRole('button', { name: 'Move Nicosia up' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Move Troodos down' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Move Troodos up' }));
    expect(tripStops()).toEqual(['Nicosia', 'Troodos', 'Paphos']);
    expect(screen.getByRole('status')).toHaveTextContent('Moved Troodos to stop 2 of 3.');

    await user.click(screen.getByRole('button', { name: 'Move Nicosia down' }));
    expect(tripStops()).toEqual(['Troodos', 'Nicosia', 'Paphos']);
  });

  it('keeps focus on the moved stop so it can be moved again by keyboard', async () => {
    const { user } = setup();
    for (const name of ['Nicosia', 'Paphos', 'Troodos']) {
      await user.click(screen.getByRole('button', { name: `Add ${name} to My Trip` }));
    }

    screen.getByRole('button', { name: 'Move Troodos up' }).focus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Move Troodos up' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(tripStops()).toEqual(['Troodos', 'Nicosia', 'Paphos']);
    // Move up is now disabled, so focus moves to the stop's other move button.
    expect(screen.getByRole('button', { name: 'Move Troodos down' })).toHaveFocus();
  });

  it('asks for confirmation before resetting and restores focus when cancelled', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));

    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    const dialog = screen.getByRole('alertdialog', { name: 'Reset your trip?' });
    expect(dialog).toHaveAccessibleDescription('This removes all 2 stops from My Trip.');
    expect(within(dialog).getByRole('button', { name: 'Cancel' })).toHaveFocus();

    await user.click(within(dialog).getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(tripStops()).toEqual(['Limassol', 'Paphos']);
    expect(screen.getByRole('button', { name: 'Reset trip' })).toHaveFocus();
  });

  it('cancels the reset confirmation with Escape', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Reset trip' }));

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(tripStops()).toEqual(['Limassol']);
    expect(screen.getByRole('button', { name: 'Reset trip' })).toHaveFocus();
  });

  it('resets the trip after confirmation', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));

    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));

    expect(tripStops()).toEqual([]);
    expect(within(tripRegion()).getByText('0 stops')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Trip reset.');
    expect(screen.getByRole('heading', { level: 2, name: 'My Trip' })).toHaveFocus();
    expect(JSON.parse(localStorage.getItem(TRIP_STORAGE_KEY) ?? 'null')).toEqual([]);
  });

  it('saves the trip and restores it on the next visit', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Troodos to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Ayia Napa to My Trip' }));

    expect(JSON.parse(localStorage.getItem(TRIP_STORAGE_KEY) ?? 'null')).toEqual(['troodos', 'ayia-napa']);
  });

  it('loads a previously saved trip', () => {
    localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(['ayia-napa', 'nicosia']));
    setup();
    expect(tripStops()).toEqual(['Ayia Napa', 'Nicosia']);
    expect(within(tripRegion()).getByText('2 stops')).toBeInTheDocument();
  });

  it('shows the trip on a map of Cyprus, numbered in trip order', async () => {
    const { user } = setup();
    const map = within(tripRegion()).getByRole('img', { name: /^Map of Cyprus/ });
    expect(map).toHaveAccessibleName('Map of Cyprus showing the six destinations. Your trip has no stops yet.');
    expect(map.querySelectorAll('[data-place]')).toHaveLength(6);

    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    expect(map).toHaveAccessibleName('Map of Cyprus showing your trip: Paphos.');

    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Move Nicosia up' }));
    expect(map).toHaveAccessibleName('Map of Cyprus showing your route: Nicosia, then Paphos.');
    expect(map.querySelector('[data-place="nicosia"] .trip-map__number')).toHaveTextContent('1');
    expect(map.querySelector('[data-place="paphos"] .trip-map__number')).toHaveTextContent('2');
    expect(map.querySelector('[data-place="troodos"] .trip-map__number')).toBeNull();
    expect(map.querySelector('.trip-map__route')).toBeInTheDocument();
  });
});

describe('Destination filter', () => {
  const ALL = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];

  function shownNames() {
    const destinations = screen.getByRole('region', { name: 'Destinations' });
    return within(destinations)
      .queryAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);
  }

  function filterGroup() {
    return screen.getByRole('group', { name: 'Filter destinations by type' });
  }

  function choice(name: string) {
    return within(filterGroup()).getByRole('button', { name });
  }

  it('offers five choices in order, with All selected and all six destinations shown', () => {
    setup();
    const names = within(filterGroup())
      .getAllByRole('button')
      .map((button) => button.textContent);
    expect(names).toEqual(['All', 'City', 'Coast', 'History', 'Mountains']);
    expect(choice('All')).toHaveAttribute('aria-pressed', 'true');
    for (const name of ['City', 'Coast', 'History', 'Mountains']) {
      expect(choice(name)).toHaveAttribute('aria-pressed', 'false');
    }
    expect(shownNames()).toEqual(ALL);
  });

  it.each([
    ['Coast', ['Larnaca', 'Limassol', 'Ayia Napa']],
    ['City', ['Nicosia']],
    ['History', ['Paphos']],
    ['Mountains', ['Troodos']],
  ])('%s shows only its destinations, in their usual order', async (type, expected) => {
    const { user } = setup();
    await user.click(choice(type));
    expect(shownNames()).toEqual(expected);
    expect(choice(type)).toHaveAttribute('aria-pressed', 'true');
    expect(choice('All')).toHaveAttribute('aria-pressed', 'false');
  });

  it('removes filtered-out cards from the page, so they are not focusable or read out', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    expect(screen.queryByRole('button', { name: 'Add Nicosia to My Trip' })).not.toBeInTheDocument();
    expect(screen.queryByText('Nicosia', { selector: 'h3' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add Larnaca to My Trip' })).toBeInTheDocument();
  });

  it('shows all six again, in order, when All is chosen', async () => {
    const { user } = setup();
    await user.click(choice('Mountains'));
    await user.click(choice('All'));
    expect(shownNames()).toEqual(ALL);
    expect(choice('All')).toHaveAttribute('aria-pressed', 'true');
  });

  it('changes nothing when the selected choice is chosen again', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(choice('Coast'));
    expect(shownNames()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
    expect(choice('Coast')).toHaveAttribute('aria-pressed', 'true');
  });

  it('keeps My Trip and the map the same while a trip stop is filtered out', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    const map = within(tripRegion()).getByRole('img', { name: /^Map of Cyprus/ });
    expect(map).toHaveAccessibleName('Map of Cyprus showing your trip: Nicosia.');

    await user.click(choice('Coast'));

    expect(shownNames()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
    expect(screen.queryByRole('button', { name: 'Nicosia is in My Trip' })).not.toBeInTheDocument();
    expect(tripStops()).toEqual(['Nicosia']);
    expect(within(tripRegion()).getByText('1 stop')).toBeInTheDocument();
    expect(map).toHaveAccessibleName('Map of Cyprus showing your trip: Nicosia.');
    expect(map.querySelector('[data-place="nicosia"] .trip-map__number')).toHaveTextContent('1');

    await user.click(choice('All'));
    expect(screen.getByRole('button', { name: 'Nicosia is in My Trip' })).toBeInTheDocument();
  });

  it('keeps the filter selected after adding a shown destination', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    expect(tripStops()).toEqual(['Larnaca']);
    expect(choice('Coast')).toHaveAttribute('aria-pressed', 'true');
    expect(shownNames()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
  });

  it('keeps the filter selected after removing a stop and after resetting the trip', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    await user.click(choice('Coast'));

    await user.click(screen.getByRole('button', { name: 'Remove Paphos from My Trip' }));
    expect(choice('Coast')).toHaveAttribute('aria-pressed', 'true');
    expect(shownNames()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);

    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));
    expect(tripStops()).toEqual([]);
    expect(choice('Coast')).toHaveAttribute('aria-pressed', 'true');
    expect(shownNames()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
  });

  it('does not change the status message when the filter changes', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Added Paphos to My Trip.');

    await user.click(choice('Coast'));
    expect(status).toHaveTextContent('Added Paphos to My Trip.');
    await user.click(choice('All'));
    expect(status).toHaveTextContent('Added Paphos to My Trip.');
  });

  it('does not save the filter between visits', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    expect(localStorage.getItem(TRIP_STORAGE_KEY) ?? '').not.toMatch(/Coast/);
    expect(Object.keys(localStorage)).toEqual([TRIP_STORAGE_KEY]);
  });

  it('can be used with the keyboard only', async () => {
    const { user } = setup();
    choice('All').focus();
    await user.tab();
    expect(choice('City')).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(shownNames()).toEqual(['Nicosia']);
    await user.tab();
    await user.keyboard(' ');
    expect(shownNames()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
  });
});
