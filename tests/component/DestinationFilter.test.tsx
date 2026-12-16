import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';

const ALL = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];

function setup() {
  const user = userEvent.setup();
  const view = render(<App />);
  return { user, ...view };
}

function choice(name: string) {
  const group = screen.getByRole('group', { name: 'Filter destinations by type' });
  return within(group).getByRole('button', { name });
}

function shown() {
  return within(screen.getByRole('region', { name: 'Destinations' }))
    .queryAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);
}

function expectSelected(name: string) {
  const group = screen.getByRole('group', { name: 'Filter destinations by type' });
  const pressed = within(group).getAllByRole('button', { pressed: true });
  expect(pressed.map((button) => button.textContent)).toEqual([name]);
}

describe('Destination filter', () => {
  it('starts with All selected and all six destinations', () => {
    setup();
    const group = screen.getByRole('group', { name: 'Filter destinations by type' });
    expect(within(group).getAllByRole('button').map((button) => button.textContent)).toEqual([
      'All', 'City', 'Coast', 'History', 'Mountains',
    ]);
    expectSelected('All');
    expect(shown()).toEqual(ALL);
  });

  it.each([
    ['City', ['Nicosia']],
    ['Coast', ['Larnaca', 'Limassol', 'Ayia Napa']],
    ['History', ['Paphos']],
    ['Mountains', ['Troodos']],
  ])('shows only the %s destinations', async (type, names) => {
    const { user } = setup();
    await user.click(choice(type));
    expectSelected(type);
    expect(shown()).toEqual(names);
  });

  it('shows all six again when All is chosen', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));
    await user.click(choice('All'));
    expect(shown()).toEqual(ALL);
  });

  it('leaves My Trip, the map and the status message alone', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Add Nicosia to My Trip' }));
    const trip = screen.getByRole('region', { name: 'My Trip' });
    const before = trip.innerHTML;

    await user.click(choice('Coast'));

    expect(screen.queryByRole('button', { name: 'Nicosia is in My Trip' })).not.toBeInTheDocument();
    expect(within(trip).getByRole('button', { name: 'Remove Nicosia from My Trip' })).toBeInTheDocument();
    expect(trip.innerHTML).toBe(before);
    expect(screen.getByRole('status')).toHaveTextContent('Added Nicosia to My Trip.');

    await user.click(choice('All'));
    expect(screen.getByRole('button', { name: 'Nicosia is in My Trip' })).toBeInTheDocument();
  });

  it('keeps the filter when a destination is added, removed or the trip is reset', async () => {
    const { user } = setup();
    await user.click(choice('Coast'));

    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    expect(screen.getByRole('button', { name: 'Remove Larnaca from My Trip' })).toBeInTheDocument();
    expectSelected('Coast');

    await user.click(screen.getByRole('button', { name: 'Remove Larnaca from My Trip' }));
    expectSelected('Coast');

    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));
    expectSelected('Coast');
    expect(shown()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
  });
});
