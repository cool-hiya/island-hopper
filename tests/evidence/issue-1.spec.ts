import { expect, test } from './fixtures';

// Runtime evidence for issue 1, Trip postcard.

test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

test('write and copy a trip postcard', async ({ page, shot, caption, highlight }) => {
  const write = page.getByRole('button', { name: 'Write my postcard' });
  const copy = page.getByRole('button', { name: 'Copy postcard' });
  const card = page.getByRole('region', { name: 'Greetings from Cyprus!' });
  const status = page.getByRole('status');
  const add = (name: string) => page.getByRole('button', { name: `Add ${name} to My Trip` }).click();

  await page.goto('/');
  await expect(write).toHaveCount(0);
  await caption('Criterion 1: empty trip, no postcard button');
  await shot('01-empty-trip');

  for (const name of ['Nicosia', 'Troodos', 'Paphos']) await add(name);
  await caption('Criterion 1: the button appears with the first stop');
  await highlight(write);
  await shot('02-button');

  await write.click();
  await expect(card).toBeVisible();
  await caption('Criterion 2: the example postcard, line by line');
  await highlight(card);
  await shot('03-postcard');

  await page.getByRole('button', { name: 'Move Paphos up' }).click();
  await expect(card).toContainText('Nicosia → Paphos → Troodos');
  await caption('Criterion 3: reordering updates the open postcard');
  await highlight(card);
  await shot('04-reordered');

  await copy.click();
  await expect(status).toHaveText('Postcard copied.');
  await caption('Criterion 4: copied');
  await highlight(status);
  await shot('05-copied');

  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error('blocked for this walkthrough'));
  });
  await copy.click();
  await expect(status).toHaveText("Couldn't copy. Select the text and copy it yourself.");
  await caption('Criterion 4: copying fails (simulated)');
  await highlight(status);
  await shot('06-copy-failed');

  await page.reload();
  await expect(card).toHaveCount(0);
  await caption('Criterion 5: after a reload the trip stays and the postcard is closed');
  await shot('07-reloaded');

  for (const name of ['Larnaca', 'Limassol', 'Ayia Napa']) await add(name);
  await write.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(copy).toBeFocused();
  await caption('Criterion 6: opened by keyboard, six stops wrap, focus visible on Copy');
  await shot('08-keyboard-six-stops');

  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(card).toHaveCount(0);
  await caption('Criterion 3: an empty trip closes the postcard');
  await shot('09-reset-closed');
});
