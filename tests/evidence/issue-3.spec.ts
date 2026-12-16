import { expect, test } from './fixtures';

test('filter destinations by type', async ({ page, shot, caption, highlight }) => {
  const filters = page.getByRole('group', { name: 'Filter destinations by type' });
  const choice = (name: string) => filters.getByRole('button', { name, exact: true });
  const cards = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  const trip = page.getByRole('region', { name: 'My Trip' });

  // No button colour fade, so a screenshot never catches a choice half way between states.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await caption('Criterion 1: All is selected, six destinations');
  await highlight(filters);
  await expect(cards).toHaveCount(6);
  await shot('1-opening-all');

  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await choice('Coast').click();
  await caption('Criteria 2 and 4: Coast hides Nicosia; My Trip, map and status are unchanged');
  await expect(cards).toHaveText(['Larnaca', 'Limassol', 'Ayia Napa']);
  await highlight(trip);
  await shot('4-coast-trip-and-map-unchanged');

  await caption('Criterion 5: add under Coast, the filter stays selected');
  const add = page.getByRole('button', { name: 'Add Limassol to My Trip' });
  await highlight(add);
  await add.click();
  await expect(trip.getByText('2 stops')).toBeVisible();
  await highlight(filters);
  await shot('5-added-filter-kept');

  await caption('Criterion 6: remove a stop, the filter stays selected');
  await page.getByRole('button', { name: 'Remove Limassol from My Trip' }).click();
  await expect(trip.getByText('1 stop')).toBeVisible();
  await highlight(filters);
  await shot('6-removed-filter-kept');

  await caption('Criteria 3 and 4: All again; Nicosia still shows it is in My Trip');
  await choice('All').click();
  await expect(cards).toHaveCount(6);
  await highlight(page.getByRole('button', { name: 'Nicosia is in My Trip' }));
  await shot('3-all-again');

  await choice('Coast').click();
  await page.reload();
  await caption('Criterion 7: after reload, All is selected and the trip is kept');
  await expect(cards).toHaveCount(6);
  await expect(trip.getByText('1 stop')).toBeVisible();
  await highlight(filters);
  await shot('7-after-reload');

  await caption('Criterion 6: reset the trip, the filter stays selected');
  await choice('Coast').click();
  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(trip.getByText('0 stops')).toBeVisible();
  await highlight(filters);
  await shot('6-reset-filter-kept');

  // Criterion 8: keyboard only. No highlight(), so the real focus ring is what shows.
  await page.reload();
  await page.keyboard.press('Tab'); // skip link
  for (const name of ['All', 'City', 'Coast', 'History', 'Mountains']) {
    await page.keyboard.press('Tab');
    await expect(choice(name)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(choice(name)).toHaveAttribute('aria-pressed', 'true');
    await caption(`Criterion 8: ${name} chosen by keyboard`);
    await shot(`8-keyboard-${name}`);
  }
  await page.keyboard.press('Shift+Tab');
  await caption('Criterion 8: History focused, Mountains selected');
  await shot('8-focused-vs-selected');
});
