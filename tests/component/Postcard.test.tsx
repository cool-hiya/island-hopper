import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../../src/App';
import { TRIP_STORAGE_KEY } from '../../src/lib/storage';

function setup(ids: string[] = []) {
  if (ids.length) window.localStorage.setItem(TRIP_STORAGE_KEY, JSON.stringify(ids));
  const user = userEvent.setup();
  render(<App />);
  return { user };
}

const writeButton = () => screen.queryByRole('button', { name: 'Write my postcard' });

afterEach(() => vi.restoreAllMocks());

describe('Trip postcard', () => {
  it('offers the action only when the trip has a stop', async () => {
    const { user } = setup();
    expect(writeButton()).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    expect(writeButton()).toBeInTheDocument();
  });

  it('shows the postcard line by line', async () => {
    const { user } = setup(['nicosia', 'troodos', 'paphos']);
    await user.click(writeButton()!);
    const card = screen.getByRole('region', { name: 'Greetings from Cyprus!' });
    expect(within(card).getByRole('heading', { name: 'Greetings from Cyprus!' })).toBeInTheDocument();
    expect(within(card).getByText('Nicosia → Troodos → Paphos')).toBeInTheDocument();
    expect(within(card).getByText('🏙️⛰️🏛️')).toBeInTheDocument();
    expect(within(card).getByText('3 stops, 0 regrets.')).toBeInTheDocument();
  });

  it('says 1 stop for a single stop', async () => {
    const { user } = setup(['paphos']);
    await user.click(writeButton()!);
    expect(screen.getByText('1 stop, 0 regrets.')).toBeInTheDocument();
  });

  it('hides the decorative emoji line from screen readers', async () => {
    const { user } = setup(['paphos']);
    await user.click(writeButton()!);
    const card = screen.getByRole('region', { name: 'Greetings from Cyprus!' });
    expect(within(card).getByText('🏛️')).toHaveAttribute('aria-hidden', 'true');
  });

  it('updates as the trip changes and closes when the trip is empty', async () => {
    const { user } = setup(['nicosia', 'paphos']);
    await user.click(writeButton()!);
    await user.click(screen.getByRole('button', { name: 'Move Paphos up' }));
    expect(screen.getByText('Paphos → Nicosia')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Add Troodos to My Trip' }));
    expect(screen.getByText('3 stops, 0 regrets.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Remove Nicosia from My Trip' }));
    expect(screen.getByText('Paphos → Troodos')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));
    expect(screen.queryByRole('region', { name: 'Greetings from Cyprus!' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Add Paphos to My Trip' }));
    expect(screen.queryByRole('region', { name: 'Greetings from Cyprus!' })).not.toBeInTheDocument();
    expect(writeButton()).toBeInTheDocument();
  });

  it('copies the text and announces it, again on a second press', async () => {
    const { user } = setup(['nicosia', 'troodos', 'paphos']);
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
    await user.click(writeButton()!);
    await user.click(screen.getByRole('button', { name: 'Copy postcard' }));
    expect(writeText).toHaveBeenCalledWith(
      'Greetings from Cyprus!\nNicosia → Troodos → Paphos\n🏙️⛰️🏛️\n3 stops, 0 regrets.',
    );
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Postcard copied.');
    const first = status.textContent;
    await user.click(screen.getByRole('button', { name: 'Copy postcard' }));
    expect(status).toHaveTextContent('Postcard copied.');
    expect(status.textContent).not.toBe(first);
  });

  it('tells the user when copying fails', async () => {
    const { user } = setup(['paphos']);
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
    await user.click(writeButton()!);
    await user.click(screen.getByRole('button', { name: 'Copy postcard' }));
    expect(screen.getByRole('status')).toHaveTextContent("Couldn't copy. Select the text and copy it yourself.");
  });

  it('is closed after a reload while the trip stays', async () => {
    const { user } = setup(['paphos']);
    await user.click(writeButton()!);
    cleanup();
    render(<App />);
    expect(screen.queryByRole('region', { name: 'Greetings from Cyprus!' })).not.toBeInTheDocument();
    expect(writeButton()).toBeInTheDocument();
    expect(within(screen.getByRole('region', { name: 'My Trip' })).getByText('1 stop')).toBeInTheDocument();
  });
});
