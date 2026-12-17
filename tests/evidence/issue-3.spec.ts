import { expect, test } from './fixtures';

// Walkthrough for issue 3: filter destinations by type. Records evidence; real tests live in tests/.

test('filter destinations by type while a trip stop is hidden', async ({ page, shot, caption, highlight }) => {
  await page.goto('/');
  const group = page.getByRole('group', { name: 'Filter destinations by type' });
  const destinations = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  const trip = page.getByRole('region', { name: 'My Trip' });
  // Buttons fade their background for 120 ms; wait so screenshots show the final state.
  const settle = () => page.waitForTimeout(400);
  const choice = (name: string) => group.getByRole('button', { name, exact: true });

  await caption('Page opens: All is selected and all six destinations show');
  await highlight(group);
  await expect(choice('All')).toHaveAttribute('aria-pressed', 'true');
  await expect(destinations).toHaveCount(6);
  await settle();
  await shot('initial-all');

  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await choice('Coast').click();
  await caption('Coast: only Larnaca, Limassol and Ayia Napa. Nicosia is hidden but still in My Trip and on the map');
  await expect(destinations).toHaveText(['Larnaca', 'Limassol', 'Ayia Napa']);
  await expect(trip.getByText('1 stop')).toBeVisible();
  await highlight(trip);
  await settle();
  await shot('coast-trip-and-map-kept');

  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();
  await caption('Adding Larnaca keeps Coast selected');
  await expect(choice('Coast')).toHaveAttribute('aria-pressed', 'true');
  await highlight(choice('Coast'));
  await settle();
  await shot('filter-kept-after-add');

  for (const name of ['City', 'History', 'Mountains']) {
    await choice(name).click();
    await caption(`${name} is selected`);
    await expect(choice(name)).toHaveAttribute('aria-pressed', 'true');
    await settle();
    await shot(`filter-${name.toLowerCase()}`);
  }

  await choice('All').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await caption('Keyboard only: Tab to City, Enter. Selected (filled) differs from focused (outline)');
  await expect(choice('City')).toBeFocused();
  await expect(destinations).toHaveText(['Nicosia']);
  await settle();
  await shot('keyboard-city-focused');

  await choice('All').click();
  await caption('All again: six destinations; Nicosia card shows it is in My Trip');
  await expect(destinations).toHaveCount(6);
  await expect(page.getByRole('button', { name: 'Nicosia is in My Trip' })).toBeVisible();
  await settle();
  await shot('back-to-all');

  await choice('Coast').click();
  await page.reload();
  await caption('After reload: All is selected again and the trip is kept');
  await expect(choice('All')).toHaveAttribute('aria-pressed', 'true');
  await expect(destinations).toHaveCount(6);
  await expect(trip.getByText('2 stops')).toBeVisible();
  await settle();
  await shot('after-reload');
});
