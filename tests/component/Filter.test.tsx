import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';

const ALL = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];
const CHOICES = ['All', 'City', 'Coast', 'History', 'Mountains'];

function setup() {
  const user = userEvent.setup();
  const view = render(<App />);
  return { user, ...view };
}

function filters() {
  return screen.getByRole('group', { name: 'Filter destinations by type' });
}

function choice(name: string) {
  return within(filters()).getByRole('button', { name });
}

function shownDestinations() {
  return within(screen.getByRole('region', { name: 'Destinations' }))
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);
}

function expectSelected(name: string) {
  for (const other of CHOICES) {
    expect(choice(other)).toHaveAttribute('aria-pressed', String(other === name));
  }
}

function tripRegion() {
  return screen.getByRole('region', { name: 'My Trip' });
}

function map() {
  return within(tripRegion()).getByRole('img', { name: /^Map of Cyprus/ });
}

describe('Destination filter', () => {
  it('offers the choices in order, with All selected and all six destinations shown', () => {
    setup();
    expect(within(filters()).getAllByRole('button').map((button) => button.textContent)).toEqual(CHOICES);
    expectSelected('All');
    expect(shownDestinations()).toEqual(ALL);
  });

  it.each([
    ['City', ['Nicosia']],
    ['Coast', ['Larnaca', 'Limassol', 'Ayia Napa']],
    ['History', ['Paphos']],
    ['Mountains', ['Troodos']],
  ])('shows only %s destinations, in their usual order', async (type, names) => {
    const { user } = setup();
    await user.click(choice(type));

    expectSelected(type);
    expect(shownDestinations()).toEqual(names);
    for (const hidden of ALL.filter((name) => !names.includes(name))) {
      expect(screen.queryByRole('button', { name: `Add ${hidden} to My Trip` })).not.toBeInTheDocument();
    }
  });

  it('shows all six again, in order, when All is chosen', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(choice('All'));

    expectSelected('All');
    expect(shownDestinations()).toEqual(ALL);
  });

  it('changes nothing when the selected choice is chosen again', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(choice('Coast'));

    expectSelected('Coast');
    expect(shownDestinations()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
  });

  it('keeps a hidden destination in My Trip and on the map', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    await user.click(choice('Coast'));

    expect(screen.queryByRole('heading', { level: 3, name: 'Nicosia' })).not.toBeInTheDocument();
    expect(within(tripRegion()).getByText('1 stop')).toBeInTheDocument();
    expect(within(tripRegion()).getByRole('button', { name: 'Remove Nicosia from My Trip' })).toBeInTheDocument();
    expect(map()).toHaveAccessibleName('Map of Cyprus showing your trip: Nicosia.');

    await user.click(choice('All'));
    expect(screen.getByRole('button', { name: 'Nicosia is in My Trip' })).toBeInTheDocument();
  });

  it('leaves the status message as it is, and announces nothing of its own', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();

    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    await user.click(choice('History'));
    expect(screen.getByRole('status').textContent).toBe('Added Larnaca to My Trip.');
  });

  it('stays selected when a shown destination is added', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));

    expectSelected('Coast');
    expect(shownDestinations()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
    expect(within(tripRegion()).getByRole('button', { name: 'Remove Limassol from My Trip' })).toBeInTheDocument();
  });

  it('stays selected when a stop is removed and when the trip is reset', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    await user.click(choice('Coast'));

    await user.click(screen.getByRole('button', { name: 'Remove Nicosia from My Trip' }));
    expectSelected('Coast');

    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));
    expectSelected('Coast');
    expect(shownDestinations()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
  });

  it('is not remembered on the next visit, while the trip is', async () => {
    const { user, unmount } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    await user.click(choice('Coast'));
    unmount();
    render(<App />);

    expectSelected('All');
    expect(shownDestinations()).toEqual(ALL);
    expect(within(tripRegion()).getByRole('button', { name: 'Remove Paphos from My Trip' })).toBeInTheDocument();
  });
});
