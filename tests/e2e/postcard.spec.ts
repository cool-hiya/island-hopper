import { expect, test, type Page } from '@playwright/test';

// Each Playwright test gets a fresh browser context, so localStorage starts empty.
test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

const EXAMPLE = ['Greetings from Cyprus!', 'Nicosia → Troodos → Paphos', '🏙️⛰️🏛️', '3 stops, 0 regrets.'];

function postcard(page: Page) {
  return page.getByRole('region', { name: 'Greetings from Cyprus!' });
}

/** Clipboard lines. Windows hands plain text back with CRLF line endings, so split on either. */
async function clipboardLines(page: Page) {
  const text = await page.evaluate(() => navigator.clipboard.readText());
  return text.split(/\r?\n/);
}

async function addStops(page: Page, ...names: string[]) {
  for (const name of names) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
}

test('writes and copies the example postcard', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Write my postcard' })).toHaveCount(0);
  await addStops(page, 'Nicosia', 'Troodos', 'Paphos');

  await page.getByRole('button', { name: 'Write my postcard' }).click();

  await expect(postcard(page).locator('h3, p')).toHaveText(EXAMPLE);
  await postcard(page).getByRole('button', { name: 'Copy postcard' }).click();
  await expect(page.getByRole('status')).toHaveText('Postcard copied.');
  expect(await clipboardLines(page)).toEqual(EXAMPLE);
});

test('a reload closes the postcard but keeps the trip', async ({ page }) => {
  await page.goto('/');
  await addStops(page, 'Nicosia', 'Troodos', 'Paphos');
  await page.getByRole('button', { name: 'Write my postcard' }).click();
  await expect(postcard(page)).toBeVisible();

  await page.reload();

  await expect(postcard(page)).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'My Trip' }).getByText('3 stops')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Write my postcard' })).toBeVisible();
});

test('the postcard can be opened and copied with the keyboard only', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Limassol to My Trip' }).focus();
  await page.keyboard.press('Enter');

  await page.getByRole('button', { name: 'Write my postcard' }).focus();
  await page.keyboard.press('Enter');
  await expect(postcard(page).getByRole('heading', { level: 3, name: 'Greetings from Cyprus!' })).toBeFocused();

  // From the postcard heading, Tab reaches Copy postcard.
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Copy postcard' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Postcard copied.');
  expect(await clipboardLines(page)).toEqual(['Greetings from Cyprus!', 'Limassol', '⛵', '1 stop, 0 regrets.']);
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('a postcard of all six destinations fits and can be copied', async ({ page }) => {
    await page.goto('/');
    await addStops(page, 'Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa');

    const write = page.getByRole('button', { name: 'Write my postcard' });
    await write.scrollIntoViewIfNeeded();
    await write.click();

    const route = postcard(page).getByText('Nicosia → Larnaca → Limassol → Paphos → Troodos → Ayia Napa');
    await expect(route).toBeVisible();
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(320);
    const box = await route.boundingBox();
    expect(box!.x + box!.width).toBeLessThanOrEqual(320);

    const copy = page.getByRole('button', { name: 'Copy postcard' });
    await copy.scrollIntoViewIfNeeded();
    await expect(copy).toBeInViewport();
    await copy.click();
    await expect(page.getByRole('status')).toHaveText('Postcard copied.');
  });
});
