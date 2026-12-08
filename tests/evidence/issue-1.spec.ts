import { expect, test } from './fixtures';

// Runtime evidence for issue #1, Trip postcard. Run: npm run evidence -- tests/evidence/issue-1.spec.ts
// Assertions here only wait for the right moment; the real tests are in tests/component and tests/e2e.

test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

test('write, update and copy a trip postcard', async ({ page, shot, caption, highlight }) => {
  await page.goto('/');
  const trip = page.getByRole('region', { name: 'My Trip' });
  const postcard = page.getByRole('region', { name: 'Greetings from Cyprus!' });

  await caption('Criterion 1: an empty trip has no Write my postcard button');
  await highlight(trip);
  await shot('ac1-empty-trip-no-button');

  for (const name of ['Nicosia', 'Troodos', 'Paphos']) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
  const write = page.getByRole('button', { name: 'Write my postcard' });
  await caption('Criterion 1: with stops, the button appears in My Trip');
  await highlight(write);
  await shot('ac1-button-appears');

  await write.click();
  await expect(postcard.getByText('3 stops, 0 regrets.')).toBeVisible();
  await caption('Criterion 2: Nicosia, Troodos, Paphos gives the example postcard');
  await highlight(postcard);
  await shot('ac2-example-postcard');

  await page.getByRole('button', { name: 'Move Paphos up' }).click();
  await page.getByRole('button', { name: 'Add Ayia Napa to My Trip' }).click();
  await expect(postcard.getByText('4 stops, 0 regrets.')).toBeVisible();
  await caption('Criterion 3: reorder and add, and the postcard updates straight away');
  await highlight(postcard);
  await shot('ac3-postcard-updates');

  const copy = page.getByRole('button', { name: 'Copy postcard' });
  await copy.click();
  await expect(page.getByRole('status')).toHaveText('Postcard copied.');
  await caption('Criterion 4: Copy postcard announces "Postcard copied."');
  await highlight(page.getByRole('status'));
  await shot('ac4-postcard-copied');

  await page.reload();
  await expect(trip.getByText('4 stops')).toBeVisible();
  await caption('Criterion 5: after a reload, the postcard is closed and the trip is still there');
  await highlight(trip);
  await shot('ac5-after-reload');

  for (const name of ['Nicosia', 'Paphos', 'Troodos', 'Ayia Napa']) {
    await page.getByRole('button', { name: `Remove ${name} from My Trip` }).click();
  }
  await caption('Criterion 3: when the trip becomes empty, the postcard is gone');
  await highlight(trip);
  await shot('ac3-empty-trip-closes');

  for (const name of ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa']) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
  await page.getByRole('button', { name: 'Write my postcard' }).focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(copy).toBeFocused();
  await caption('Criterion 6: all six stops, opened by keyboard, with Copy postcard focused');
  await highlight(postcard);
  await shot('ac6-six-stops-keyboard');
});
