import { expect, test, type Page } from '@playwright/test';

const EXAMPLE = 'Greetings from Cyprus!\nNicosia → Troodos → Paphos\n🏙️⛰️🏛️\n3 stops, 0 regrets.';

function postcard(page: Page) {
  return page.getByRole('region', { name: 'Greetings from Cyprus!' });
}

async function add(page: Page, ...names: string[]) {
  for (const name of names) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
}

/** The system clipboard may use Windows line endings. */
async function clipboard(page: Page) {
  return (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n');
}

test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

test('opens and copies the postcard with the keyboard only', async ({ page }) => {
  await page.goto('/');
  await add(page, 'Nicosia', 'Troodos', 'Paphos');

  await page.getByRole('button', { name: 'Write my postcard' }).focus();
  await page.keyboard.press('Enter');
  await expect(postcard(page)).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Copy postcard' })).toBeFocused();
  await page.keyboard.press('Enter');

  await expect(page.getByRole('status')).toHaveText('Postcard copied.');
  expect(await clipboard(page)).toBe(EXAMPLE);
});

test('the postcard is closed after a reload and the trip is still there', async ({ page }) => {
  await page.goto('/');
  await add(page, 'Nicosia', 'Paphos');
  await page.getByRole('button', { name: 'Write my postcard' }).click();
  await expect(postcard(page)).toBeVisible();

  await page.reload();

  await expect(page.getByRole('region', { name: 'My Trip' }).getByRole('listitem')).toHaveCount(2);
  await expect(postcard(page)).toHaveCount(0);
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('a postcard with all six destinations wraps, and can be copied', async ({ page }) => {
    await page.goto('/');
    await add(page, 'Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa');
    await page.getByRole('button', { name: 'Write my postcard' }).click();
    await expect(postcard(page)).toContainText('6 stops, 0 regrets.');

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect(await postcard(page).evaluate((card) => card.scrollWidth - card.clientWidth)).toBeLessThanOrEqual(0);

    await page.getByRole('button', { name: 'Copy postcard' }).click();
    await expect(page.getByRole('status')).toHaveText('Postcard copied.');
    expect(await clipboard(page)).toContain('Nicosia → Larnaca → Limassol → Paphos → Troodos → Ayia Napa');
  });
});
