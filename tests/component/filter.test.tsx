import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';

const ALL = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];
const COAST = ['Larnaca', 'Limassol', 'Ayia Napa'];

function setup() {
  const user = userEvent.setup();
  const view = render(<App />);
  return { user, ...view };
}

function filterGroup() {
  return screen.getByRole('group', { name: 'Filter destinations by type' });
}

function choice(name: string) {
  return within(filterGroup()).getByRole('button', { name });
}

function pressedChoices() {
  return within(filterGroup())
    .queryAllByRole('button', { pressed: true })
    .map((button) => button.textContent);
}

function shownCards() {
  return within(screen.getByRole('region', { name: 'Destinations' }))
    .queryAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);
}

function tripRegion() {
  return screen.getByRole('region', { name: 'My Trip' });
}

function tripStops() {
  return within(tripRegion())
    .queryAllByRole('button', { name: /^Remove .+ from My Trip$/ })
    .map((button) => button.getAttribute('aria-label')?.replace(/^Remove (.+) from My Trip$/, '$1'));
}

describe('destination filter', () => {
  it('starts on All with the five choices in order and all six destinations', () => {
    setup();
    expect(within(filterGroup()).getAllByRole('button').map((button) => button.textContent)).toEqual([
      'All',
      'City',
      'Coast',
      'History',
      'Mountains',
    ]);
    expect(pressedChoices()).toEqual(['All']);
    expect(shownCards()).toEqual(ALL);
  });

  it.each([
    ['City', ['Nicosia']],
    ['Coast', COAST],
    ['History', ['Paphos']],
    ['Mountains', ['Troodos']],
  ])('%s shows only its destinations and is the only selected choice', async (name, expected) => {
    const { user } = setup();
    await user.click(choice(name));

    expect(shownCards()).toEqual(expected);
    expect(pressedChoices()).toEqual([name]);
    // Hidden cards leave no controls behind for Tab or assistive technology.
    for (const hidden of ALL.filter((place) => !expected.includes(place))) {
      expect(screen.queryByRole('button', { name: `Add ${hidden} to My Trip` })).not.toBeInTheDocument();
    }
  });

  it('shows all six again, in order, when All is chosen', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(choice('All'));

    expect(shownCards()).toEqual(ALL);
    expect(pressedChoices()).toEqual(['All']);
  });

  it('changes nothing when the selected choice is chosen again', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(choice('Coast'));

    expect(shownCards()).toEqual(COAST);
    expect(pressedChoices()).toEqual(['Coast']);
  });

  it('keeps My Trip, the map and the status message while a stop is filtered out', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    await user.click(choice('Coast'));

    expect(shownCards()).not.toContain('Nicosia');
    expect(tripStops()).toEqual(['Nicosia']);
    expect(within(tripRegion()).getByText('1 stop')).toBeInTheDocument();
    const map = within(tripRegion()).getByRole('img', { name: /^Map of Cyprus/ });
    expect(map).toHaveAccessibleName('Map of Cyprus showing your trip: Nicosia.');
    expect(map.querySelector('[data-place="nicosia"] .trip-map__number')).toHaveTextContent('1');
    expect(screen.getByRole('status')).toHaveTextContent('Added Nicosia to My Trip.');

    await user.click(choice('All'));
    expect(screen.getByRole('button', { name: 'Nicosia is in My Trip' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Added Nicosia to My Trip.');
  });

  it('keeps the filter when a shown destination is added', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));

    expect(tripStops()).toEqual(['Limassol']);
    expect(pressedChoices()).toEqual(['Coast']);
    expect(shownCards()).toEqual(COAST);
  });

  it('keeps the filter when a stop is removed and when the trip is reset', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    await user.click(choice('Coast'));

    await user.click(screen.getByRole('button', { name: 'Remove Larnaca from My Trip' }));
    expect(tripStops()).toEqual(['Nicosia']);
    expect(pressedChoices()).toEqual(['Coast']);
    expect(shownCards()).toEqual(COAST);

    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));
    expect(tripStops()).toEqual([]);
    expect(pressedChoices()).toEqual(['Coast']);
    expect(shownCards()).toEqual(COAST);
  });

  it('does not save the filter: the next visit starts on All with the trip kept', async () => {
    const { user, unmount } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    await user.click(choice('Coast'));
    unmount();

    setup();
    expect(pressedChoices()).toEqual(['All']);
    expect(shownCards()).toEqual(ALL);
    expect(tripStops()).toEqual(['Larnaca']);
  });
});
