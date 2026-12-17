import { expect, test, type Page } from '@playwright/test';

// Each Playwright test gets a fresh browser context, so localStorage starts empty.

function trip(page: Page) {
  return page.getByRole('region', { name: 'My Trip' });
}

async function expectStops(page: Page, names: string[]) {
  const items = trip(page).getByRole('listitem');
  await expect(items).toHaveCount(names.length);
  for (const [index, name] of names.entries()) {
    await expect(items.nth(index)).toContainText(name);
  }
}

test('plan, reorder, remove and reset a trip', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: /Island Hopper/ })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 })).toHaveCount(6);
  await expect(trip(page).getByText('0 stops')).toBeVisible();

  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await page.getByRole('button', { name: 'Add Troodos to My Trip' }).click();
  await expect(trip(page).getByText('3 stops')).toBeVisible();
  await expectStops(page, ['Nicosia', 'Paphos', 'Troodos']);

  await page.getByRole('button', { name: 'Move Troodos up' }).click();
  await expectStops(page, ['Nicosia', 'Troodos', 'Paphos']);
  await expect(page.getByRole('status')).toHaveText('Moved Troodos to stop 2 of 3.');

  await page.getByRole('button', { name: 'Remove Nicosia from My Trip' }).click();
  await expectStops(page, ['Troodos', 'Paphos']);
  await expect(trip(page).getByText('2 stops')).toBeVisible();

  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expectStops(page, ['Troodos', 'Paphos']);

  await page.getByRole('button', { name: 'Reset trip' }).click();
  await page.getByRole('button', { name: 'Yes, reset trip' }).click();
  await expect(trip(page).getByText('0 stops')).toBeVisible();
  await expect(trip(page).getByText(/Your trip is empty/)).toBeVisible();
});

test('the trip survives a page reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Ayia Napa to My Trip' }).click();
  await page.getByRole('button', { name: 'Add Larnaca to My Trip' }).click();
  await page.getByRole('button', { name: 'Move Larnaca up' }).click();
  await expectStops(page, ['Larnaca', 'Ayia Napa']);

  await page.reload();

  await expectStops(page, ['Larnaca', 'Ayia Napa']);
  await expect(trip(page).getByText('2 stops')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Larnaca is in My Trip' })).toBeVisible();
});

test('the trip can be built and reordered with the keyboard only', async ({ page }) => {
  await page.goto('/');

  const addLimassol = page.getByRole('button', { name: 'Add Limassol to My Trip' });
  await addLimassol.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Add Troodos to My Trip' }).focus();
  await page.keyboard.press('Space');
  await expectStops(page, ['Limassol', 'Troodos']);

  await page.getByRole('button', { name: 'Move Troodos up' }).focus();
  await page.keyboard.press('Enter');
  await expectStops(page, ['Troodos', 'Limassol']);
  await expect(page.getByRole('button', { name: 'Move Troodos down' })).toBeFocused();

  await page.getByRole('button', { name: 'Reset trip' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Reset trip' })).toBeFocused();
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('has no horizontal scrolling and all controls remain usable', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Add Ayia Napa to My Trip' }).click();
    await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(320);

    const moveUp = page.getByRole('button', { name: 'Move Paphos up' });
    await moveUp.scrollIntoViewIfNeeded();
    await expect(moveUp).toBeInViewport();
    await moveUp.click();
    await expectStops(page, ['Paphos', 'Ayia Napa']);
  });
});

function filterButton(page: Page, name: string) {
  return page.getByRole('group', { name: 'Filter destinations by type' }).getByRole('button', { name });
}

async function expectShown(page: Page, names: string[]) {
  const headings = page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
  await expect(headings).toHaveText(names);
}

test('filter: a reload goes back to All and keeps the trip', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Nicosia to My Trip' }).click();
  await filterButton(page, 'Coast').click();
  await expectShown(page, ['Larnaca', 'Limassol', 'Ayia Napa']);
  await expect(trip(page).getByText('1 stop')).toBeVisible();

  await page.reload();

  await expect(filterButton(page, 'All')).toHaveAttribute('aria-pressed', 'true');
  await expectShown(page, ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa']);
  await expectStops(page, ['Nicosia']);
});

async function chooseEveryFilterWithKeyboard(page: Page) {
  await page.goto('/');
  await filterButton(page, 'All').focus();
  const expected: [string, string[]][] = [
    ['City', ['Nicosia']],
    ['Coast', ['Larnaca', 'Limassol', 'Ayia Napa']],
    ['History', ['Paphos']],
    ['Mountains', ['Troodos']],
  ];
  for (const [name, names] of expected) {
    await page.keyboard.press('Tab');
    await expect(filterButton(page, name)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(filterButton(page, name)).toHaveAttribute('aria-pressed', 'true');
    await expectShown(page, names);
  }
  await filterButton(page, 'All').focus();
  await page.keyboard.press('Space');
  await expect(filterButton(page, 'All')).toHaveAttribute('aria-pressed', 'true');
  await expectShown(page, ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa']);
}

test('filter: every choice works with the keyboard only', async ({ page }) => {
  await chooseEveryFilterWithKeyboard(page);
});

test.describe('filter at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('all five choices fit without horizontal scrolling and work', async ({ page }) => {
    await chooseEveryFilterWithKeyboard(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    for (const name of ['All', 'City', 'Coast', 'History', 'Mountains']) {
      await filterButton(page, name).scrollIntoViewIfNeeded();
      await expect(filterButton(page, name)).toBeInViewport();
    }
  });
});
