import { expect, test } from './fixtures';

// Walkthrough for issue #1, the trip postcard.
test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

test('write and copy a trip postcard', async ({ page, shot, caption, highlight }) => {
  const trip = page.getByRole('region', { name: 'My Trip' });
  const status = page.getByRole('status');
  const postcard = page.getByRole('region', { name: 'Greetings from Cyprus!' });
  const write = page.getByRole('button', { name: 'Write my postcard' });
  const copy = page.getByRole('button', { name: 'Copy postcard' });
  const add = (name: string) => page.getByRole('button', { name: `Add ${name} to My Trip` });

  await page.goto('/');
  await expect(write).toHaveCount(0);
  await caption('Criterion 1: an empty trip has no postcard button');
  await highlight(trip);
  await shot('1-empty-trip');

  for (const name of ['Nicosia', 'Troodos', 'Paphos']) await add(name).click();
  await caption('Criterion 1: with stops, the button appears');
  await highlight(write);
  await shot('2-button');

  await write.press('Enter');
  await expect(postcard).toBeVisible();
  await caption('Criterion 2: the postcard, line by line');
  await highlight(postcard);
  await shot('3-postcard');

  await page.keyboard.press('Tab');
  await expect(copy).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(status).toHaveText('Postcard copied.');
  await caption('Criteria 4 and 6: copied with the keyboard; status says so');
  await highlight(status);
  await shot('4-copied');

  await page.getByRole('button', { name: 'Move Paphos up' }).click();
  await expect(postcard).toContainText('Nicosia → Paphos → Troodos');
  await caption('Criterion 3: reordering updates the postcard');
  await highlight(postcard);
  await shot('5-reordered');

  for (const name of ['Larnaca', 'Limassol', 'Ayia Napa']) await add(name).click();
  await expect(postcard).toContainText('6 stops, 0 regrets.');
  await caption('Criterion 6 and edge case: all six destinations still fit');
  await highlight(postcard);
  await shot('6-six-stops');

  await page.reload();
  await expect(write).toBeVisible();
  await expect(postcard).toHaveCount(0);
  await caption('Criterion 5: after a reload the trip remains and the postcard is closed');
  await highlight(trip);
  await shot('7-after-reload');

  await write.click();
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error('denied'));
  });
  await copy.click();
  await expect(status).toHaveText("Couldn't copy. Select the text and copy it yourself.");
  await caption('Criterion 4: copying fails (simulated)');
  await highlight(status);
  await shot('8-copy-failed');

  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(postcard).toHaveCount(0);
  await caption('Criterion 3: an empty trip closes the postcard');
  await highlight(trip);
  await shot('9-reset');
});
