import { expect, test } from './fixtures';

test('filter destinations by type', async ({ page, shot, caption, highlight }) => {
  await page.goto('/');
  const filter = page.getByRole('group', { name: 'Filter destinations by type' });
  const choice = (name: string) => filter.getByRole('button', { name });
  const cards = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  const trip = page.getByRole('region', { name: 'My Trip' });

  await caption('Criterion 1: All is selected and six destinations show');
  await highlight(filter);
  await expect(choice('All')).toHaveAttribute('aria-pressed', 'true');
  await expect(cards).toHaveCount(6);
  await shot('1-all-selected');

  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await choice('Coast').click();
  await caption('Criteria 2 and 4: Coast shows 3 cards; Nicosia is hidden but still in My Trip and on the map');
  await expect(cards).toHaveText(['Larnaca', 'Limassol', 'Ayia Napa']);
  await highlight(trip);
  await expect(trip.getByRole('img', { name: /Nicosia/ })).toBeVisible();
  await shot('2-coast-nicosia-in-trip');

  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();
  await caption('Criterion 5: after adding Larnaca, Coast is still selected');
  await highlight(choice('Coast'));
  await expect(choice('Coast')).toHaveAttribute('aria-pressed', 'true');
  await shot('5-added-filter-stays');

  await page.getByRole('button', { name: 'Remove Larnaca from My Trip' }).click();
  await caption('Criterion 6: after removing a stop, Coast is still selected');
  await expect(choice('Coast')).toHaveAttribute('aria-pressed', 'true');
  await shot('6-removed-filter-stays');

  await choice('All').click();
  await caption('Criterion 3 and 4: All shows six again; Nicosia shows it is in My Trip');
  await expect(cards).toHaveCount(6);
  await expect(page.getByRole('button', { name: 'Nicosia is in My Trip' })).toBeVisible();
  await shot('3-all-again');

  await caption('Criterion 8: keyboard only, with visible focus');
  await choice('All').focus();
  for (const name of ['City', 'Coast', 'History', 'Mountains']) {
    await page.keyboard.press('Tab');
    await expect(choice(name)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(choice(name)).toHaveAttribute('aria-pressed', 'true');
    await highlight(choice(name));
    await shot(`8-keyboard-${name.toLowerCase()}`);
  }

  await choice('Coast').click();
  await page.reload();
  await caption('Criterion 7: after reload, All is selected and the trip is still there');
  await expect(choice('All')).toHaveAttribute('aria-pressed', 'true');
  await expect(cards).toHaveCount(6);
  await expect(trip.getByText('1 stop')).toBeVisible();
  await shot('7-after-reload');
});
