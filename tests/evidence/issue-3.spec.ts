import { expect, test } from './fixtures';

test('filter destinations by type', async ({ page, shot, caption, highlight }) => {
  const group = page.getByRole('group', { name: 'Filter destinations by type' });
  const choice = (name: string) => group.getByRole('button', { name, exact: true });
  const cards = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  const trip = page.getByRole('region', { name: 'My Trip' });

  // No colour transition, so no screenshot catches a button half-filled.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(cards).toHaveCount(6);
  await caption('Criterion 1: All is selected, six destinations');
  await highlight(group);
  await shot('01-all-selected');

  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await choice('Coast').click();
  await expect(cards).toHaveCount(3);
  await caption('Criteria 2 and 4: Coast hides Nicosia; My Trip and the map keep it');
  await highlight(trip);
  await shot('02-coast-trip-unchanged');

  await page.getByRole('button', { name: 'Add Limassol to My Trip' }).click();
  await expect(trip.getByText('2 stops')).toBeVisible();
  await caption('Criterion 5: adding keeps Coast selected');
  await highlight(group);
  await shot('03-added-still-coast');

  await page.getByRole('button', { name: 'Remove Limassol from My Trip' }).click();
  await expect(trip.getByText('1 stop')).toBeVisible();
  await caption('Criterion 6: removing a stop keeps Coast selected');
  await highlight(group);
  await shot('04-removed-still-coast');

  await choice('All').click();
  await expect(cards).toHaveCount(6);
  await caption('Criteria 3 and 4: all six again, Nicosia still in My Trip');
  await highlight(page.getByRole('button', { name: 'Nicosia is in My Trip' }));
  await shot('05-all-again');

  await choice('Coast').click();
  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(trip.getByText('0 stops')).toBeVisible();
  await caption('Criterion 6: resetting the trip keeps Coast selected');
  await highlight(group);
  await shot('06-reset-still-coast');

  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();
  await page.reload();
  await expect(cards).toHaveCount(6);
  await caption('Criterion 7: after a reload All is selected and the trip is still there');
  await highlight(trip);
  await shot('07-after-reload');

  await page.keyboard.press('Tab'); // skip link
  for (const name of ['All', 'City', 'Coast', 'History', 'Mountains']) {
    await page.keyboard.press('Tab');
    await expect(choice(name)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(choice(name)).toHaveAttribute('aria-pressed', 'true');
    await caption(`Criterion 8: ${name} chosen with the keyboard`);
    await shot(`08-keyboard-${name}`);
  }

  await page.keyboard.press('Shift+Tab');
  await expect(choice('History')).toBeFocused();
  await caption('FR-2: History has focus, Mountains is selected');
  await shot('09-focus-and-selected');
});
