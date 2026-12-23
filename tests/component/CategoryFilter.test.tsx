import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';

function setup() {
  const user = userEvent.setup();
  render(<App />);
  const filter = screen.getByRole('group', { name: 'Filter by category' });
  const option = (name: string) => within(filter).getByRole('button', { name });
  return { user, option };
}

function shownNames() {
  return within(screen.getByRole('region', { name: 'Destinations' }))
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent);
}

describe('category filter', () => {
  it('starts on All with an empty status', () => {
    const { option } = setup();
    expect(option('All')).toHaveAttribute('aria-pressed', 'true');
    expect(shownNames()).toHaveLength(6);
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('announces nothing when the chosen option is chosen again', async () => {
    const { user, option } = setup();
    await user.click(option('All'));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();

    await user.click(option('Coast'));
    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    await user.click(option('Coast'));
    expect(screen.getByRole('status')).toHaveTextContent('Added Larnaca to My Trip.');
  });

  it('keeps the filter through adding, moving, removing and resetting', async () => {
    const { user, option } = setup();
    const expectCoast = () => {
      expect(option('Coast')).toHaveAttribute('aria-pressed', 'true');
      expect(shownNames()).toEqual(['Larnaca', 'Limassol', 'Ayia Napa']);
    };
    await user.click(option('Coast'));

    await user.click(screen.getByRole('button', { name: 'Add Larnaca to My Trip' }));
    await user.click(screen.getByRole('button', { name: 'Add Limassol to My Trip' }));
    expectCoast();
    await user.click(screen.getByRole('button', { name: 'Move Limassol up' }));
    expectCoast();
    await user.click(screen.getByRole('button', { name: 'Remove Limassol from My Trip' }));
    expectCoast();
    await user.click(screen.getByRole('button', { name: 'Reset trip' }));
    await user.click(screen.getByRole('button', { name: 'Yes, reset trip' }));
    expectCoast();
  });
});
