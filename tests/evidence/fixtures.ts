import fs from 'node:fs';
import path from 'node:path';
import { expect, test as base, type Locator, type TestInfo } from '@playwright/test';

// Where evidence goes: .verification/issue-<n>/ for tests/evidence/issue-<n>.spec.ts,
// and test-results/evidence-example/ for anything else (such as example.spec.ts).
function evidenceFolder(testInfo: TestInfo) {
  const root = path.dirname(testInfo.config.configFile ?? process.cwd());
  const match = /^issue-(\d+)\.spec\.ts$/.exec(path.basename(testInfo.file));
  return match
    ? path.join(root, '.verification', `issue-${match[1]}`)
    : path.join(root, 'test-results', 'evidence-example');
}

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const CAPTION_ID = 'evidence-caption';
const HIGHLIGHT_ATTRIBUTE = 'data-evidence-highlight';

// How long each caption, highlight and screenshot stays on screen, so a person can follow the video (milliseconds).
const HOLD_MS = 1500;

type Evidence = {
  /** Saves a full-page screenshot as screenshots/<name>-<desktop|small-screen>.png. */
  shot: (name: string) => Promise<void>;
  /**
   * Shows a caption banner across the top of the page, such as "Criterion 4: copy the postcard".
   * It appears in the video and in later screenshots until the next caption. Pass '' to remove it.
   */
  caption: (text: string) => Promise<void>;
  /** Outlines an element, such as the button being pressed, until the next highlight. */
  highlight: (target: Locator) => Promise<void>;
  saveVideo: void;
};

// Playwright's fixture callback is named `provide` here, not `use`, so the React hooks
// lint rule doesn't mistake it for React's use().
export const test = base.extend<Evidence>({
  shot: async ({ page }, provide, testInfo) => {
    const folder = path.join(evidenceFolder(testInfo), 'screenshots');
    // A caption stays on screen in the video (position: fixed). For a full-page screenshot, it
    // moves to the top of the page instead, so it isn't left halfway down the image.
    const pinCaption = (position: 'fixed' | 'absolute') =>
      page.evaluate(
        ({ id, position }) => {
          const banner = document.getElementById(id);
          if (banner) banner.style.position = position;
        },
        { id: CAPTION_ID, position },
      );
    await provide(async (name) => {
      await pinCaption('absolute');
      await page.screenshot({ path: path.join(folder, `${slug(name)}-${testInfo.project.name}.png`), fullPage: true });
      await pinCaption('fixed');
      await page.waitForTimeout(HOLD_MS);
    });
  },

  caption: async ({ page }, provide) => {
    await provide(async (text) => {
      await page.evaluate(
        ({ id, text }) => {
          document.getElementById(id)?.remove();
          if (!text) return;
          const banner = document.createElement('div');
          banner.id = id;
          banner.setAttribute('aria-hidden', 'true');
          banner.textContent = text;
          Object.assign(banner.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            right: '0',
            zIndex: '2147483647',
            padding: '8px 12px',
            background: 'rgba(17, 24, 39, 0.88)',
            color: '#fff',
            font: '600 15px/1.35 system-ui, sans-serif',
            textAlign: 'center',
            pointerEvents: 'none',
          });
          document.body.append(banner);
        },
        { id: CAPTION_ID, text },
      );
      if (text) await page.waitForTimeout(HOLD_MS);
    });
  },

  highlight: async ({ page }, provide) => {
    await provide(async (target) => {
      await page.evaluate((attribute) => {
        document.querySelectorAll(`[${attribute}]`).forEach((element) => {
          (element as HTMLElement).style.outline = '';
          (element as HTMLElement).style.outlineOffset = '';
          element.removeAttribute(attribute);
        });
      }, HIGHLIGHT_ATTRIBUTE);
      await target.scrollIntoViewIfNeeded();
      await target.evaluate((element, attribute) => {
        (element as HTMLElement).style.outline = '4px solid #f59e0b';
        (element as HTMLElement).style.outlineOffset = '3px';
        element.setAttribute(attribute, '');
      }, HIGHLIGHT_ATTRIBUTE);
      await page.waitForTimeout(HOLD_MS);
    });
  },

  // Saves each walkthrough's video as video/<test title>-<desktop|small-screen>.webm.
  saveVideo: [
    async ({ page }, provide, testInfo) => {
      await provide();
      const video = page.video();
      if (!video) return;
      await page.context().close(); // the video is only complete once the page closes
      const folder = path.join(evidenceFolder(testInfo), 'video');
      fs.mkdirSync(folder, { recursive: true });
      await video.saveAs(path.join(folder, `${slug(testInfo.title)}-${testInfo.project.name}.webm`));
    },
    { auto: true },
  ],
});

export { expect };
