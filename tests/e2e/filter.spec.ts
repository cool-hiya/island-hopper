import { expect, test, type Locator, type Page } from '@playwright/test';

const CHOICES = ['All', 'City', 'Coast', 'History', 'Mountains'];
const SHOWN: Record<string, string[]> = {
  All: ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'],
  City: ['Nicosia'],
  Coast: ['Larnaca', 'Limassol', 'Ayia Napa'],
  History: ['Paphos'],
  Mountains: ['Troodos'],
};

function choice(page: Page, name: string) {
  return page.getByRole('group', { name: 'Filter destinations by type' }).getByRole('button', { name, exact: true });
}

async function expectSelected(page: Page, selected: string) {
  for (const name of CHOICES) {
    await expect(choice(page, name)).toHaveAttribute('aria-pressed', String(name === selected));
  }
  await expect(page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 })).toHaveText(
    SHOWN[selected],
  );
}

const style = (locator: Locator, property: string) =>
  locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property);

test('every filter can be chosen with the keyboard only, with visible focus', async ({ page }) => {
  await page.goto('/');

  // Tab from the top of the page reaches the choices in order.
  await page.keyboard.press('Tab'); // skip link
  for (const [index, name] of CHOICES.entries()) {
    await page.keyboard.press('Tab');
    await expect(choice(page, name)).toBeFocused();
    expect(await style(choice(page, name), 'outline-style')).toBe('solid');
    await page.keyboard.press(index % 2 === 0 ? 'Enter' : 'Space');
    await expectSelected(page, name);
  }

  // Shift+Tab back to All.
  for (let step = 0; step < 4; step += 1) await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Enter');
  await expectSelected(page, 'All');
});

test('the selected choice has its own background, unlike a focused one', async ({ page }) => {
  // No colour fade, so each colour is read in its final state.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await choice(page, 'All').focus();
  await page.keyboard.press('Tab');
  await expect(choice(page, 'City')).toBeFocused();

  const selected = await style(choice(page, 'All'), 'background-color');
  expect(await style(choice(page, 'City'), 'background-color')).not.toBe(selected);
  expect(await style(choice(page, 'All'), 'outline-style')).toBe('none');

  await choice(page, 'All').hover();
  expect(await style(choice(page, 'All'), 'background-color')).toBe(selected);
});

test('hidden cards cannot be reached with Tab', async ({ page }) => {
  await page.goto('/');
  await choice(page, 'Coast').click();
  await choice(page, 'Mountains').focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Add Larnaca to My Trip' })).toBeFocused();
});

test('a reload returns to All and keeps the trip', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await choice(page, 'Coast').click();
  await expectSelected(page, 'Coast');

  await page.reload();

  await expectSelected(page, 'All');
  await expect(page.getByRole('region', { name: 'My Trip' }).getByRole('listitem')).toContainText(['Nicosia']);
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('every filter fits and works without horizontal scrolling', async ({ page }) => {
    await page.goto('/');
    for (const name of [...CHOICES.slice(1), 'All']) {
      await choice(page, name).click();
      await expectSelected(page, name);
      for (const other of CHOICES) await expect(choice(page, other)).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
  });
});
