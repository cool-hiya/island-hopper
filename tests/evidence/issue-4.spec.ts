import { expect, test } from './fixtures';

// Walkthrough for issue 4: filter destinations by category.
// highlight() draws its own outline, so it is not used where the app's focus ring is the point.

const OPTIONS = ['All', 'City', 'Coast', 'History', 'Mountains'];

test('filter destinations by category', async ({ page, shot, caption, highlight }) => {
  await page.goto('/');
  const filter = page.getByRole('group', { name: 'Filter by category' });
  const option = (name: string) => filter.getByRole('button', { name, exact: true });
  const cards = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  const status = page.getByRole('status');

  await caption('1, 6: first open. All is chosen, six destinations, empty status');
  await expect(cards).toHaveCount(6);
  await shot('01-first-open');

  await page.keyboard.press('Tab'); // skip link
  for (const name of OPTIONS) {
    await page.keyboard.press('Tab');
    await expect(option(name)).toBeFocused();
    await caption(`4: keyboard focus on ${name}, All is chosen`);
    await shot(`02-focus-${name}`);
  }

  for (const [name, count] of [['City', 1], ['Coast', 3], ['History', 1], ['Mountains', 1], ['All', 6]] as const) {
    await caption(`2, 3, 5, 6: choose ${name}`);
    await option(name).click();
    await expect(cards).toHaveCount(count);
    await expect(option(name)).toHaveAttribute('aria-pressed', 'true');
    // The status sits in the My Trip panel, below the list on a small screen.
    await highlight(status);
    await shot(`03-chosen-${name}`);
  }

  await page.reload();
  await page.keyboard.press('Tab');
  for (let index = 0; index < 3; index += 1) await page.keyboard.press('Tab');
  await expect(option('Coast')).toBeFocused();
  await caption('4: focus on Coast (outline) while All is chosen (filled)');
  await shot('04-focus-differs-from-chosen');

  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await option('Coast').click();
  const trip = page.getByRole('region', { name: 'My Trip' });
  await expect(cards).toHaveCount(3);
  await expect(trip.getByRole('listitem')).toContainText(['Paphos']);
  await caption('7: Coast hides Paphos, which stays in My Trip, the count and the map');
  await highlight(trip);
  await shot('05-hidden-stop-kept');

  await page.reload();
  await expect(cards).toHaveCount(6);
  await expect(option('All')).toHaveAttribute('aria-pressed', 'true');
  await caption('8: after a reload with Coast chosen, All is chosen again');
  await highlight(filter);
  await shot('06-after-reload');
});
