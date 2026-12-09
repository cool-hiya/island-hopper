import { expect, test } from './fixtures';

test('trip postcard', async ({ page, context, browserName, shot, caption, highlight }) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await caption('An empty trip has no postcard action');
  await shot('empty-trip');

  for (const name of ['Nicosia', 'Troodos', 'Paphos']) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
  const write = page.getByRole('button', { name: 'Write my postcard' });
  await caption('With stops, Write my postcard appears');
  await highlight(write);
  await shot('write-button');

  await write.click();
  const card = page.getByRole('region', { name: 'Greetings from Cyprus!' });
  await expect(card).toBeVisible();
  await caption('The postcard: heading, route, emojis, sign-off');
  await highlight(card);
  await shot('postcard');

  await page.getByRole('button', { name: 'Move Paphos up' }).click();
  await expect(card.getByText('Nicosia → Paphos → Troodos')).toBeVisible();
  await caption('Reordering updates the postcard straight away');
  await shot('postcard-reordered');

  await page.getByRole('button', { name: 'Copy postcard' }).click();
  await expect(page.getByRole('status')).toHaveText('Postcard copied.');
  await caption('Copy postcard announces "Postcard copied."');
  await highlight(page.getByRole('status'));
  await shot('copied');
});
