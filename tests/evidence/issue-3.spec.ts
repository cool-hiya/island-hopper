import { expect, test } from './fixtures';

// Walkthrough for issue 3: filter destinations by type.

test('filter destinations by type', async ({ page, shot, caption, highlight }) => {
  const choice = (name: string) => page.getByRole('button', { name, exact: true });
  const destinations = page.getByRole('region', { name: 'Destinations' });
  const trip = page.getByRole('region', { name: 'My Trip' });

  await page.goto('/');
  await caption('Criterion 1: a new page has All selected and six destinations');
  await highlight(choice('All'));
  await expect(choice('All')).toHaveAttribute('aria-pressed', 'true');
  await shot('c1-all-selected');

  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await expect(trip.getByText('1 stop')).toBeVisible();

  await caption('Criterion 2 and 4: Coast shows 3 cards; Nicosia is hidden but still in My Trip and on the map');
  await choice('Coast').click();
  await expect(destinations.getByRole('heading', { level: 3 })).toHaveText(['Larnaca', 'Limassol', 'Ayia Napa']);
  await highlight(trip);
  await shot('c2-c4-coast-nicosia-hidden-trip-and-map');

  for (const [type, name] of [['City', 'Nicosia'], ['History', 'Paphos'], ['Mountains', 'Troodos']]) {
    await caption(`Criterion 2: ${type} shows only ${name}`);
    await choice(type).click();
    await expect(destinations.getByRole('heading', { level: 3 })).toHaveText([name]);
    await shot(`c2-${type.toLowerCase()}`);
  }

  await caption('Criterion 5: add a shown destination; the filter stays selected');
  await choice('Coast').click();
  const add = page.getByRole('button', { name: 'Add Larnaca to My Trip' });
  await highlight(add);
  await add.click();
  await expect(trip.getByText('2 stops')).toBeVisible();
  await highlight(choice('Coast'));
  await expect(choice('Coast')).toHaveAttribute('aria-pressed', 'true');
  await shot('c5-added-filter-still-coast');

  await caption('Criterion 6: remove a stop; the filter stays selected');
  await page.getByRole('button', { name: 'Remove Larnaca from My Trip' }).click();
  await expect(choice('Coast')).toHaveAttribute('aria-pressed', 'true');
  await shot('c6-removed-filter-still-coast');

  await caption('Criterion 3 and 4: All shows all six; Nicosia shows it is in My Trip');
  await choice('All').click();
  await expect(destinations.getByRole('heading', { level: 3 })).toHaveCount(6);
  await highlight(page.getByRole('button', { name: 'Nicosia is in My Trip' }));
  await shot('c3-c4-all-nicosia-in-trip');

  await caption('Criterion 6: reset the trip; the filter stays selected');
  await choice('History').click();
  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(trip.getByText('0 stops')).toBeVisible();
  await expect(choice('History')).toHaveAttribute('aria-pressed', 'true');
  await shot('c6-reset-filter-still-history');

  await caption('Criterion 7: after a reload All is selected and the trip is still there');
  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await choice('Mountains').click();
  await page.reload();
  await expect(choice('All')).toHaveAttribute('aria-pressed', 'true');
  await expect(trip.getByText('1 stop')).toBeVisible();
  await shot('c7-after-reload');

  await caption('Criterion 8: keyboard only; Tab to each choice, press Enter or Space');
  await choice('All').focus();
  for (const [type, key] of [['City', 'Enter'], ['Coast', 'Space'], ['History', 'Enter'], ['Mountains', 'Space']]) {
    await page.keyboard.press('Tab');
    await expect(choice(type)).toBeFocused();
    await page.keyboard.press(key);
    await expect(choice(type)).toHaveAttribute('aria-pressed', 'true');
    await shot(`c8-keyboard-${type.toLowerCase()}`);
  }
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Enter');
  await expect(choice('All')).toHaveAttribute('aria-pressed', 'true');
  await caption('Criterion 8: All, by keyboard');
  await shot('c8-keyboard-all');
});
