import { expect, test } from './fixtures';

// Walkthrough for issue 3: filter destinations by type. It records evidence; the real tests are in
// tests/component/ and tests/e2e/. Each caption is written after the step it describes has happened.

const ALL_SIX = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];
const COAST = ['Larnaca', 'Limassol', 'Ayia Napa'];

test('filter destinations by type', async ({ page, shot, caption, highlight }) => {
  // About 17 captions at roughly 8 s each plus speech time, plus spare. The repo's timeout is 120 s.
  test.setTimeout(300_000);
  const t0 = Date.now();

  const say = async (text: string) => {
    await caption(text);
    console.log(`NARRATE ${test.info().project.name} ${Date.now() - t0} ${text}`);
    await page.waitForTimeout(text.split(/\s+/).length * 400);
  };

  const filter = (name: string) => page.getByRole('button', { name, exact: true });
  const group = page.getByRole('group', { name: 'Filter destinations by type' });
  const headings = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  const trip = page.getByRole('region', { name: 'My Trip' });

  await page.goto('/');

  // Criterion 1
  await expect(filter('All')).toHaveAttribute('aria-pressed', 'true');
  await expect(headings).toHaveText(ALL_SIX);
  await say('Criterion 1: on a new page, All is selected and all six destinations are shown.');
  await highlight(group);
  await shot('criterion-1-all-selected');

  // Criterion 2
  await filter('Coast').click();
  await expect(headings).toHaveText(COAST);
  await say('Criterion 2: Coast is selected and shows Larnaca, Limassol and Ayia Napa.');
  await highlight(group);
  await shot('criterion-2-coast');
  await filter('City').click();
  await expect(headings).toHaveText(['Nicosia']);
  await say('Criterion 2: City is selected and shows only Nicosia.');
  await shot('criterion-2-city');
  await filter('History').click();
  await expect(headings).toHaveText(['Paphos']);
  await say('Criterion 2: History is selected and shows only Paphos.');
  await shot('criterion-2-history');
  await filter('Mountains').click();
  await expect(headings).toHaveText(['Troodos']);
  await say('Criterion 2: Mountains is selected and shows only Troodos.');
  await shot('criterion-2-mountains');

  // Criterion 3
  await filter('All').click();
  await expect(headings).toHaveText(ALL_SIX);
  await say('Criterion 3: All is chosen again and all six destinations are back in their usual order.');
  await highlight(group);
  await shot('criterion-3-all-again');

  // Criterion 4
  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await filter('Coast').click();
  await expect(headings).toHaveText(COAST);
  await expect(page.getByRole('button', { name: 'Nicosia is in My Trip' })).toHaveCount(0);
  await expect(trip.getByText('1 stop')).toBeVisible();
  await expect(page.getByTestId('trip-map')).toHaveAccessibleName('Map of Cyprus showing your trip: Nicosia.');
  await say('Criterion 4: Coast hides the Nicosia card, yet My Trip still lists Nicosia and the map still marks it.');
  await highlight(trip);
  await shot('criterion-4-hidden-but-in-trip');
  await filter('All').click();
  await expect(page.getByRole('button', { name: 'Nicosia is in My Trip' })).toBeVisible();
  await say('Criterion 4: with All chosen again, the Nicosia card shows it is in My Trip.');
  await highlight(page.getByRole('button', { name: 'Nicosia is in My Trip' }));
  await shot('criterion-4-card-back');

  // Criterion 5
  await filter('Coast').click();
  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();
  await expect(trip.getByText('2 stops')).toBeVisible();
  await expect(filter('Coast')).toHaveAttribute('aria-pressed', 'true');
  await expect(headings).toHaveText(COAST);
  await say('Criterion 5: Larnaca is added, My Trip has two stops, and Coast is still selected.');
  await highlight(filter('Coast'));
  await shot('criterion-5-add-keeps-filter');

  // Criterion 6
  await page.getByRole('button', { name: 'Remove Nicosia from My Trip' }).click();
  await expect(trip.getByText('1 stop')).toBeVisible();
  await expect(filter('Coast')).toHaveAttribute('aria-pressed', 'true');
  await say('Criterion 6: Nicosia is removed from My Trip, and Coast is still selected.');
  await highlight(filter('Coast'));
  await shot('criterion-6-remove-keeps-filter');
  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(trip.getByText('0 stops')).toBeVisible();
  await expect(filter('Coast')).toHaveAttribute('aria-pressed', 'true');
  await say('Criterion 6: the trip is reset to zero stops, and Coast is still selected.');
  await highlight(filter('Coast'));
  await shot('criterion-6-reset-keeps-filter');

  // Criterion 7
  await page.getByRole('button', { name: 'Add Limassol to My Trip' }).click();
  await expect(trip.getByText('1 stop')).toBeVisible();
  await page.reload();
  await expect(filter('All')).toHaveAttribute('aria-pressed', 'true');
  await expect(headings).toHaveText(ALL_SIX);
  await expect(trip.getByText('1 stop')).toBeVisible();
  await expect(trip.getByRole('button', { name: 'Remove Limassol from My Trip' })).toBeVisible();
  await say('Criterion 7: after a reload, All is selected, six destinations are shown, and Limassol is still in My Trip.');
  await highlight(group);
  await shot('criterion-7-reload');

  // Criterion 8: keyboard only
  await filter('All').focus();
  await page.keyboard.press('Tab');
  await expect(filter('City')).toBeFocused();
  await expect(filter('City')).toHaveAttribute('aria-pressed', 'false');
  await expect(filter('All')).toHaveAttribute('aria-pressed', 'true');
  await say('Criterion 8: by keyboard, focus is on City, with a focus outline, while All is still the selected choice.');
  await shot('criterion-8-focus-vs-selected');
  await page.keyboard.press('Enter');
  await expect(filter('City')).toHaveAttribute('aria-pressed', 'true');
  await expect(headings).toHaveText(['Nicosia']);
  for (const [name, shown] of [
    ['Coast', COAST],
    ['History', ['Paphos']],
    ['Mountains', ['Troodos']],
  ] as const) {
    await page.keyboard.press('Tab');
    await expect(filter(name)).toBeFocused();
    await page.keyboard.press('Space');
    await expect(filter(name)).toHaveAttribute('aria-pressed', 'true');
    await expect(headings).toHaveText(shown);
  }
  await say('Criterion 8: by keyboard, Mountains is focused and selected, and only Troodos is shown.');
  await shot('criterion-8-keyboard-mountains');
  for (let i = 0; i < 4; i++) await page.keyboard.press('Shift+Tab');
  await expect(filter('All')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(filter('All')).toHaveAttribute('aria-pressed', 'true');
  await expect(headings).toHaveText(ALL_SIX);
  await say('Criterion 8: by keyboard, All is chosen again, and all six destinations are shown.');
  await shot('criterion-8-keyboard-all');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => window.innerWidth),
  );
});
