import { expect, test, type Page } from '@playwright/test';

const CHOICES = [
  ['All', 6],
  ['City', 1],
  ['Coast', 3],
  ['History', 1],
  ['Mountains', 1],
] as const;

function choice(page: Page, name: string) {
  return page.getByRole('group', { name: 'Filter destinations by type' }).getByRole('button', { name, exact: true });
}

function cards(page: Page) {
  return page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
}

test('a reload selects All and keeps the trip', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await choice(page, 'Coast').click();
  await expect(cards(page)).toHaveCount(3);

  await page.reload();

  await expect(choice(page, 'All')).toHaveAttribute('aria-pressed', 'true');
  await expect(cards(page)).toHaveCount(6);
  await expect(page.getByRole('button', { name: 'Remove Paphos from My Trip' })).toBeVisible();
});

test('every choice works with the keyboard only', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab'); // skip link

  for (const [index, [name, count]] of CHOICES.entries()) {
    await page.keyboard.press('Tab');
    await expect(choice(page, name)).toBeFocused();
    await expect(choice(page, name)).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press(index % 2 === 0 ? 'Enter' : 'Space');
    await expect(choice(page, name)).toHaveAttribute('aria-pressed', 'true');
    await expect(cards(page)).toHaveCount(count);
  }

  // Tab goes from the last choice straight to the only card left, Troodos.
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Add Troodos to My Trip' })).toBeFocused();
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('every choice works at 320 px', async ({ page }) => {
    await page.goto('/');
    for (const [name, count] of CHOICES) {
      await expect(choice(page, name)).toBeInViewport({ ratio: 1 });
      await choice(page, name).click();
      await expect(choice(page, name)).toHaveAttribute('aria-pressed', 'true');
      await expect(cards(page)).toHaveCount(count);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
  });
});
