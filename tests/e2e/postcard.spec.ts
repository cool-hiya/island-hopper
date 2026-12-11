import { expect, test, type Page } from '@playwright/test';

const ALL = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];

const postcard = (page: Page) => page.getByRole('region', { name: 'Greetings from Cyprus!' });
const writeButton = (page: Page) => page.getByRole('button', { name: 'Write my postcard' });
const copyButton = (page: Page) => page.getByRole('button', { name: 'Copy postcard' });

async function addStops(page: Page, names: string[]) {
  for (const name of names) {
    await page.getByRole('button', { name: `Add ${name} to My Trip` }).click();
  }
}

const clipboard = async (page: Page) =>
  (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n/g, '\n');

test.describe('with clipboard access', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  test('is written and copied with the keyboard only, announcing each copy', async ({ page }) => {
    await page.goto('/');
    for (const name of ['Nicosia', 'Troodos', 'Paphos']) {
      await page.getByRole('button', { name: `Add ${name} to My Trip` }).press('Enter');
    }

    await writeButton(page).press('Enter');
    await expect(postcard(page)).toContainText('Nicosia → Troodos → Paphos');
    await page.keyboard.press('Tab');
    await expect(copyButton(page)).toBeFocused();
    await expect(copyButton(page)).toBeInViewport();

    // Record every message the live region is given.
    await page.getByRole('status').evaluate((region) => {
      const seen: string[] = [];
      (window as unknown as { seen: string[] }).seen = seen;
      new MutationObserver(() => seen.push(region.textContent ?? '')).observe(region, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    });
    const announced = () =>
      page.evaluate(() => (window as unknown as { seen: string[] }).seen.filter((text) => text === 'Postcard copied.'));

    await page.keyboard.press('Enter');
    await expect(page.getByRole('status')).toHaveText('Postcard copied.');
    expect(await clipboard(page)).toBe(
      'Greetings from Cyprus!\nNicosia → Troodos → Paphos\n🏙️⛰️🏛️\n3 stops, 0 regrets.',
    );

    await page.keyboard.press('Enter');
    await expect.poll(announced).toHaveLength(2);
  });
});

test('says how to copy by hand when the clipboard refuses', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.reject(new Error('denied')) },
    });
  });
  await page.goto('/');
  await addStops(page, ['Paphos']);
  await writeButton(page).click();
  await copyButton(page).click();

  await expect(page.getByRole('status')).toHaveText("Couldn't copy. Select the text and copy it yourself.");
});

test('is closed after a reload and the trip is still there', async ({ page }) => {
  await page.goto('/');
  await addStops(page, ['Paphos', 'Larnaca']);
  await writeButton(page).click();
  await expect(postcard(page)).toBeVisible();

  await page.reload();

  await expect(writeButton(page)).toBeVisible();
  await expect(postcard(page)).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'My Trip' }).getByRole('listitem')).toHaveCount(2);
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 }, permissions: ['clipboard-read', 'clipboard-write'] });

  test('fits all six destinations and can be copied', async ({ page }) => {
    await page.goto('/');
    await addStops(page, ALL);
    await writeButton(page).click();
    await expect(postcard(page)).toContainText(ALL.join(' → '));

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    expect(await postcard(page).evaluate((card) => card.scrollWidth <= card.clientWidth)).toBe(true);

    await copyButton(page).click();
    await expect(page.getByRole('status')).toHaveText('Postcard copied.');
    expect(await clipboard(page)).toContain('6 stops, 0 regrets.');
  });
});
