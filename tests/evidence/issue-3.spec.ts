import { expect, test } from './fixtures';

test('filter destinations by type', async ({ page, shot, caption, highlight }) => {
  await page.goto('/');
  const destinations = page.getByRole('region', { name: 'Destinations' });
  const cards = destinations.getByRole('heading', { level: 3 });

  await caption('Criterion 1: All is selected and all six destinations show');
  await expect(page.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true');
  await expect(cards).toHaveCount(6);
  await shot('1-all-selected');

  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  const trip = page.getByRole('region', { name: 'My Trip' });
  await expect(trip.getByText('1 stop')).toBeVisible();

  await caption('Criteria 2 and 4: Coast shows three cards; Nicosia is hidden but still in My Trip and on the map');
  const coast = page.getByRole('button', { name: 'Coast' });
  await highlight(coast);
  await coast.click();
  await expect(cards).toHaveText(['Larnaca', 'Limassol', 'Ayia Napa']);
  await expect(trip.getByText('1 stop')).toBeVisible();
  await shot('2-4-coast-nicosia-hidden');

  await caption('Criterion 5: add Limassol; Coast stays selected');
  await page.getByRole('button', { name: 'Add Limassol to My Trip' }).click();
  await expect(trip.getByText('2 stops')).toBeVisible();
  await expect(coast).toHaveAttribute('aria-pressed', 'true');
  await highlight(coast);
  await shot('5-add-keeps-filter');

  await caption('Criterion 6: remove a stop; Coast stays selected');
  await page.getByRole('button', { name: 'Remove Nicosia from My Trip' }).click();
  await expect(coast).toHaveAttribute('aria-pressed', 'true');
  await shot('6-remove-keeps-filter');

  await caption('Criterion 3: All shows all six again');
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(cards).toHaveCount(6);
  await shot('3-all-again');

  await caption('Criterion 8: keyboard focus on a filter choice');
  await page.getByRole('button', { name: 'City' }).focus();
  await page.keyboard.press('Tab');
  await highlight(page.getByRole('button', { name: 'Coast' }));
  await shot('8-keyboard-focus');

  await caption('Criterion 7: after a reload, All is selected and the trip is kept');
  await coast.click();
  await page.reload();
  await expect(page.getByRole('button', { name: 'All', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(cards).toHaveCount(6);
  await expect(trip.getByText('1 stop')).toBeVisible();
  await shot('7-after-reload');
});
