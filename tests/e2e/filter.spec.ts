import { expect, test, type Page } from '@playwright/test';

const ALL = ['Nicosia', 'Larnaca', 'Limassol', 'Paphos', 'Troodos', 'Ayia Napa'];

const CHOICES = [
  { choice: 'City', names: ['Nicosia'], status: 'Showing 1 City destination' },
  { choice: 'Coast', names: ['Larnaca', 'Limassol', 'Ayia Napa'], status: 'Showing 3 Coast destinations' },
  { choice: 'History', names: ['Paphos'], status: 'Showing 1 History destination' },
  { choice: 'Mountains', names: ['Troodos'], status: 'Showing 1 Mountains destination' },
  { choice: 'All', names: ALL, status: 'Showing all 6 destinations' },
];

const OPTIONS = ['All', 'City', 'Coast', 'History', 'Mountains'];

function option(page: Page, name: string) {
  return page.getByRole('group', { name: 'Filter by category' }).getByRole('button', { name, exact: true });
}

function shownNames(page: Page) {
  return page.getByRole('region', { name: 'Destinations' }).getByRole('heading', { level: 3 });
}

/** The pressed state of each option in Chromium's own accessibility tree, which screen readers are given. */
async function pressedInAccessibilityTree(page: Page) {
  const session = await page.context().newCDPSession(page);
  const { nodes } = await session.send('Accessibility.getFullAXTree');
  await session.detach();
  const states: Record<string, unknown> = {};
  for (const node of nodes) {
    const name = String(node.name?.value);
    if (node.role?.value === 'button' && OPTIONS.includes(name)) {
      states[name] = node.properties?.find((property) => property.name === 'pressed')?.value.value;
    }
  }
  return states;
}

function onlyPressed(chosen: string) {
  return Object.fromEntries(OPTIONS.map((name) => [name, name === chosen ? 'true' : 'false']));
}

function look(page: Page, name: string) {
  return option(page, name).evaluate((element) => {
    const style = getComputedStyle(element);
    return { outline: `${style.outlineStyle} ${style.outlineWidth}`, background: style.backgroundColor };
  });
}

function scrollWidth(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth);
}

test('opens on All with every destination and an empty status', async ({ page }) => {
  await page.goto('/');
  await expect(option(page, 'All')).toHaveAttribute('aria-pressed', 'true');
  await expect(shownNames(page)).toHaveText(ALL);
  await expect(page.getByRole('status')).toHaveText('');
});

test('each choice shows exactly its destinations, is exposed as pressed and is announced', async ({ page }) => {
  await page.goto('/');
  expect(await pressedInAccessibilityTree(page)).toEqual(onlyPressed('All'));

  for (const { choice, names, status } of CHOICES) {
    await option(page, choice).click();
    await expect(shownNames(page)).toHaveText(names);
    await expect(page.getByRole('status')).toHaveText(status);
    expect(await pressedInAccessibilityTree(page)).toEqual(onlyPressed(choice));
  }
});

test('every option is reached with Tab, shows focus and is chosen with Enter or Space', async ({ page }) => {
  for (const key of ['Enter', 'Space']) {
    await page.goto('/');
    await page.keyboard.press('Tab'); // skip link

    for (const name of OPTIONS) {
      await page.keyboard.press('Tab');
      await expect(option(page, name)).toBeFocused();
      expect((await look(page, name)).outline).toBe('solid 3px');
    }

    // Walk back from Mountains, choosing each option on the way.
    for (const name of [...OPTIONS].reverse()) {
      await expect(option(page, name)).toBeFocused();
      await page.keyboard.press(key);
      await expect(option(page, name)).toHaveAttribute('aria-pressed', 'true');
      await expect(shownNames(page)).toHaveText(CHOICES.find((c) => c.choice === name)!.names);
      if (name !== 'All') await page.keyboard.press('Shift+Tab');
    }
  }
});

test('the focused option looks different from the chosen one', async ({ page }) => {
  await page.goto('/');
  for (let presses = 0; presses < 4; presses += 1) await page.keyboard.press('Tab'); // on Coast, All chosen
  await expect(option(page, 'Coast')).toBeFocused();
  await page.mouse.move(0, 0);

  const focused = await look(page, 'Coast');
  const chosen = await look(page, 'All');
  expect(focused.outline).toBe('solid 3px');
  expect(chosen.outline).not.toBe('solid 3px');
  expect(focused.background).not.toBe(chosen.background);
});

test('a stop hidden by the filter stays in My Trip, the count and the map', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Add Paphos to My Trip' }).click();
  await option(page, 'Coast').click();

  const trip = page.getByRole('region', { name: 'My Trip' });
  await expect(shownNames(page)).toHaveText(['Larnaca', 'Limassol', 'Ayia Napa']);
  await expect(trip.getByRole('listitem')).toContainText(['Paphos']);
  await expect(trip.getByText('1 stop')).toBeVisible();
  await expect(trip.getByRole('img', { name: 'Map of Cyprus showing your trip: Paphos.' })).toBeVisible();
});

test('a reload goes back to All and saves nothing about the filter', async ({ page }) => {
  await page.goto('/');
  await option(page, 'Mountains').click();
  await expect(shownNames(page)).toHaveText(['Troodos']);
  const storedKeys = await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)]);
  expect(storedKeys).toEqual(['island-hopper:trip']);
  expect(page.url()).toMatch(/\/$/);

  await page.reload();

  await expect(option(page, 'All')).toHaveAttribute('aria-pressed', 'true');
  await expect(shownNames(page)).toHaveText(ALL);
  await expect(page.getByRole('status')).toHaveText('');
});

test.describe('at 320 CSS pixels wide', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('all five options fit and work without sideways scrolling', async ({ page }) => {
    await page.goto('/');
    for (const name of OPTIONS) {
      await expect(option(page, name)).toBeInViewport({ ratio: 1 });
    }
    expect(await scrollWidth(page)).toBeLessThanOrEqual(320);

    for (const { choice, names } of CHOICES) {
      await option(page, choice).click();
      await expect(shownNames(page)).toHaveText(names);
      expect(await scrollWidth(page)).toBeLessThanOrEqual(320);
    }
  });
});
