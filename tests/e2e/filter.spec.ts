import { expect, test, type Page } from '@playwright/test';

const CHOICES: [string, number][] = [['City', 1], ['Coast', 3], ['History', 1], ['Mountains', 1], ['All', 6]];

function choice(page: Page, name: string) {
  return page.getByRole('group', { name: 'Filter destinations by type' }).getByRole('button', { name, exact: true });
}

function cards(page: Page) {
  return page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
}

test('a reload selects All and keeps the trip', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await choice(page, 'Coast').click();

  await page.reload();

  await expect(choice(page, 'All')).toHaveAttribute('aria-pressed', 'true');
  await expect(cards(page)).toHaveCount(6);
  await expect(page.getByRole('button', { name: 'Remove Nicosia from My Trip' })).toBeVisible();
});

test('every choice works with the keyboard only, with visible focus', async ({ page }) => {
  await page.goto('/');
  await choice(page, 'All').focus();
  for (const [name, count] of CHOICES) {
    // Tab to the choice from All, so focus moves as it does for a keyboard user.
    await choice(page, 'All').focus();
    const steps = ['All', 'City', 'Coast', 'History', 'Mountains'].indexOf(name);
    for (let step = 0; step < steps; step++) await page.keyboard.press('Tab');
    await expect(choice(page, name)).toBeFocused();
    await page.keyboard.press(name === 'All' ? 'Space' : 'Enter');
    await expect(choice(page, name)).toHaveAttribute('aria-pressed', 'true');
    await expect(cards(page)).toHaveCount(count);
  }
  await page.keyboard.press('Tab');
  await expect(choice(page, 'City')).toHaveCSS('outline-style', 'solid');
  const background = (name: string) => choice(page, name).evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await background('All')).not.toBe(await background('City'));
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('every choice works without horizontal scrolling', async ({ page }) => {
    await page.goto('/');
    for (const [name, count] of CHOICES) {
      await choice(page, name).click();
      await expect(choice(page, name)).toHaveAttribute('aria-pressed', 'true');
      await expect(cards(page)).toHaveCount(count);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
  });
});
