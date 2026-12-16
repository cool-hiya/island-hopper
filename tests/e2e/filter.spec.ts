import { expect, test, type Page } from '@playwright/test';

const ALL = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];
const CHOICES: [string, string[]][] = [
  ['City', ['Nicosia']],
  ['Coast', ['Larnaca', 'Limassol', 'Ayia Napa']],
  ['History', ['Paphos']],
  ['Mountains', ['Troodos']],
  ['All', ALL],
];

function choice(page: Page, name: string) {
  return page.getByRole('group', { name: 'Filter destinations by type' }).getByRole('button', { name, exact: true });
}

function destinationNames(page: Page) {
  return page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
}

async function expectFiltered(page: Page, name: string, destinations: string[]) {
  await expect(choice(page, name)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { pressed: true })).toHaveCount(1);
  await expect(destinationNames(page)).toHaveText(destinations);
}

test('a reload selects All again and keeps the trip', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await choice(page, 'Coast').click();
  await expectFiltered(page, 'Coast', ['Larnaca', 'Limassol', 'Ayia Napa']);

  await page.reload();

  await expectFiltered(page, 'All', ALL);
  await expect(page.getByRole('button', { name: 'Remove Paphos from My Trip' })).toBeVisible();
});

test('every filter works by keyboard only, with visible focus', async ({ page }) => {
  await page.goto('/');
  await choice(page, 'All').focus();

  for (const [index, [name, destinations]] of CHOICES.slice(0, 4).entries()) {
    await page.keyboard.press('Tab');
    await expect(choice(page, name)).toBeFocused();
    await expect(choice(page, name)).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press(index % 2 === 0 ? 'Enter' : 'Space');
    await expectFiltered(page, name, destinations);
  }

  for (let step = 0; step < 4; step += 1) await page.keyboard.press('Shift+Tab');
  await expect(choice(page, 'All')).toBeFocused();
  await page.keyboard.press('Enter');
  await expectFiltered(page, 'All', ALL);
});

test('filtered-out destinations cannot be reached by Tab', async ({ page }) => {
  await page.goto('/');
  await choice(page, 'Coast').click();
  await choice(page, 'Mountains').focus();

  for (const name of ['Larnaca', 'Limassol', 'Ayia Napa']) {
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: `Add ${name} to My Trip` })).toBeFocused();
  }
});

test('the selected choice has its own background, different from a focused one', async ({ page }) => {
  await page.goto('/');
  await choice(page, 'All').focus();
  await page.keyboard.press('Tab');

  await expect(choice(page, 'City')).toBeFocused();
  await expect(choice(page, 'All')).toHaveCSS('background-color', 'rgb(11, 92, 138)');
  await expect(choice(page, 'City')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('all five filters fit and work', async ({ page }) => {
    await page.goto('/');

    for (const [name, destinations] of CHOICES) {
      await choice(page, name).click();
      await expectFiltered(page, name, destinations);

      const box = await choice(page, name).boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(320);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
  });
});
