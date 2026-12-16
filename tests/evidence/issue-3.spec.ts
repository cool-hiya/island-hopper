import { expect, test } from './fixtures';

const TYPES = ['City', 'Coast', 'History', 'Mountains'];

test('filter destinations by type', async ({ page, shot, caption, highlight }) => {
  const choice = (name: string) =>
    page.getByRole('group', { name: 'Filter destinations by type' }).getByRole('button', { name, exact: true });
  const cards = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  const trip = page.getByRole('region', { name: 'My Trip' });
  const counts: Record<string, number> = { All: 6, City: 1, Coast: 3, History: 1, Mountains: 1 };

  const choose = async (name: string) => {
    await highlight(choice(name));
    await choice(name).click();
    await expect(cards).toHaveCount(counts[name]);
  };

  // The app drops its colour fade for reduced motion, so no screenshot catches a button mid-change.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await caption('Criterion 1: All is selected, six destinations');
  await shot('01-new-page-all');

  for (const name of TYPES) {
    await caption(`Criterion 2: only ${name}`);
    await choose(name);
    await shot(`02-${name}`);
  }

  await caption('Criterion 3: All shows all six again');
  await choose('All');
  await shot('03-all-again');

  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await caption('Criterion 4: Nicosia card hidden, still in My Trip and on the map');
  await choose('Coast');
  await highlight(trip);
  await shot('04-nicosia-hidden-still-in-trip');
  await caption('Criterion 4: All again, Nicosia card shows it is in My Trip');
  await choose('All');
  await highlight(page.getByRole('button', { name: 'Nicosia is in My Trip' }));
  await shot('04-nicosia-card-after-all');

  await choose('Coast');
  await caption('Criterion 5: adding Larnaca keeps Coast selected');
  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();
  await expect(trip.getByText('2 stops')).toBeVisible();
  await highlight(choice('Coast'));
  await shot('05-added-coast-still-selected');

  await caption('Criterion 6: removing a stop keeps Coast selected');
  await page.getByRole('button', { name: 'Remove Nicosia from My Trip' }).click();
  await expect(trip.getByText('1 stop')).toBeVisible();
  await highlight(choice('Coast'));
  await shot('06-removed-coast-still-selected');

  await caption('Criterion 7: before reload, Coast selected and a stop in the trip');
  await shot('07-before-reload');
  await page.reload();
  await expect(cards).toHaveCount(6);
  await caption('Criterion 7: after reload, All selected, trip still there');
  await highlight(choice('All'));
  await shot('07-after-reload');

  await choose('Coast');
  await caption('Criterion 6: reset keeps Coast selected');
  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(trip.getByText('0 stops')).toBeVisible();
  await highlight(choice('Coast'));
  await shot('06-reset-coast-still-selected');

  // No highlight here, so that the browser's own focus ring is what shows.
  await page.reload();
  await choice('All').focus();
  for (const name of TYPES) {
    await page.keyboard.press('Tab');
    await caption(`Criterion 8: keyboard only, ${name} focused before choosing`);
    await shot(`08-keyboard-${name}-focused`);
    await page.keyboard.press('Enter');
    await expect(cards).toHaveCount(counts[name]);
    await caption(`Criterion 8: keyboard only, ${name} chosen`);
    await shot(`08-keyboard-${name}-chosen`);
  }
  for (let step = 0; step < TYPES.length; step += 1) await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Enter');
  await expect(cards).toHaveCount(6);
  await caption('Criterion 8: keyboard only, All chosen');
  await shot('08-keyboard-All-chosen');
});
