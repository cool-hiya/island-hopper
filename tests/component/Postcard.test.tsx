import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from '../../src/App';

type User = ReturnType<typeof userEvent.setup>;

function setup() {
  const user = userEvent.setup();
  render(<App />);
  return { user };
}

async function add(user: User, ...names: string[]) {
  for (const name of names) {
    await user.click(screen.getByRole('button', { name: `Add ${name} to My Trip` }));
  }
}

const writeButton = () => screen.queryByRole('button', { name: 'Write my postcard' });
const postcard = () => screen.queryByRole('region', { name: 'Greetings from Cyprus!' });

/** The postcard's text lines as shown on screen, heading first. */
function lines() {
  return [...postcard()!.querySelectorAll('h3, p')].map((element) => element.textContent);
}

async function open(user: User) {
  await user.click(writeButton()!);
}

async function copy(user: User) {
  await user.click(screen.getByRole('button', { name: 'Copy postcard' }));
}

describe('Trip postcard', () => {
  it('offers the postcard in My Trip only once the trip has a stop', async () => {
    const { user } = setup();
    expect(writeButton()).not.toBeInTheDocument();

    await add(user, 'Nicosia');

    const trip = screen.getByRole('region', { name: 'My Trip' });
    expect(within(trip).getByRole('button', { name: 'Write my postcard' })).toBeInTheDocument();
    expect(postcard()).not.toBeInTheDocument();
  });

  it('shows the postcard line by line, with the emoji line hidden from screen readers', async () => {
    const { user } = setup();
    await add(user, 'Nicosia', 'Troodos', 'Paphos');
    await open(user);

    expect(within(postcard()!).getByRole('heading', { name: 'Greetings from Cyprus!' })).toBeInTheDocument();
    expect(lines()).toEqual(['Greetings from Cyprus!', 'Nicosia → Troodos → Paphos', '🏙️⛰️🏛️', '3 stops, 0 regrets.']);
    expect(within(postcard()!).getByText('🏙️⛰️🏛️')).toHaveAttribute('aria-hidden', 'true');
  });

  it('follows the trip as stops are added, reordered and removed', async () => {
    const { user } = setup();
    await add(user, 'Nicosia');
    await open(user);
    expect(lines().at(-1)).toBe('1 stop, 0 regrets.');

    await add(user, 'Paphos');
    expect(lines().slice(1)).toEqual(['Nicosia → Paphos', '🏙️🏛️', '2 stops, 0 regrets.']);

    await user.click(screen.getByRole('button', { name: 'Move Paphos up' }));
    expect(lines().slice(1)).toEqual(['Paphos → Nicosia', '🏛️🏙️', '2 stops, 0 regrets.']);

    await user.click(screen.getByRole('button', { name: 'Remove Paphos from My Trip' }));
    expect(lines().slice(1)).toEqual(['Nicosia', '🏙️', '1 stop, 0 regrets.']);
  });

  it('closes when the last stop is removed and stays closed', async () => {
    const { user } = setup();
    await add(user, 'Nicosia');
    await open(user);

    await user.click(screen.getByRole('button', { name: 'Remove Nicosia from My Trip' }));
    expect(postcard()).not.toBeInTheDocument();
    expect(writeButton()).not.toBeInTheDocument();

    await add(user, 'Paphos');
    expect(postcard()).not.toBeInTheDocument();
  });

  it('closes when the trip is reset', async () => {
    const { user } = setup();
    await add(user, 'Nicosia', 'Paphos');
    await open(user);

    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));
    await add(user, 'Larnaca');

    expect(postcard()).not.toBeInTheDocument();
  });

  it('copies the current postcard and says so, again on a second press', async () => {
    const { user } = setup();
    await add(user, 'Nicosia', 'Troodos', 'Paphos');
    await open(user);

    await copy(user);
    expect(await navigator.clipboard.readText()).toBe(
      'Greetings from Cyprus!\nNicosia → Troodos → Paphos\n🏙️⛰️🏛️\n3 stops, 0 regrets.',
    );
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Postcard copied.');

    const first = within(status).getByText('Postcard copied.');
    await copy(user);
    // A new node in the live region is what makes screen readers announce the same words again.
    expect(within(status).getByText('Postcard copied.')).not.toBe(first);
  });

  it('explains what to do when copying fails', async () => {
    const { user } = setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(new Error('denied'));
    await add(user, 'Nicosia');
    await open(user);

    await copy(user);

    expect(screen.getByRole('status')).toHaveTextContent("Couldn't copy. Select the text and copy it yourself.");
  });
});
