import { test, expect } from '@playwright/test';

const LANGUAGES = ['vi', 'en', 'zh', 'ja', 'ko', 'fr'];
const STEM_SUBJECTS = [
  { id: 'astronomy', screenId: '#astronomyScreen' },
  { id: 'nuclear', screenId: '#nuclearScreen' },
  { id: 'earth', screenId: '#earthScreen' }
];

function attachErrorListeners(page) {
  const pageErrors = [];
  const consoleErrors = [];

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  return { pageErrors, consoleErrors };
}

test.describe('OmniLab STEM Smoke Suite', () => {
  test('loads home screen and switches all 6 languages without console errors', async ({ page }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

    await page.goto('/');
    await expect(page.locator('#homeScreen')).toBeVisible();
    await page.locator('#settingsBtn').click();
    await expect(page.locator('#languageSelect')).toBeVisible();

    for (const lang of LANGUAGES) {
      await page.selectOption('#languageSelect', lang);
      await page.waitForTimeout(100);
      const currentLang = await page.evaluate(() => window.OmniLab?.state?.language);
      expect(currentLang).toBe(lang);
    }

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('opens Chemistry lab and runs a reaction without console errors', async ({ page }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);

    await page.goto('/');
    await page.locator('#subjectDirectory [data-subject="chemistry"]').click();
    await expect(page.locator('#labApp')).toBeVisible();

    // Run default or selected reaction via #startBtn
    await expect(page.locator('#startBtn')).toBeVisible();
    await page.locator('#startBtn').click();
    await page.waitForTimeout(300);

    await page.locator('#homeBtn').click();
    await expect(page.locator('#homeScreen')).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  for (const subject of STEM_SUBJECTS) {
    test(`opens ${subject.id} lessons and initializes 3D/2.5D stage without console errors`, async ({ page }) => {
      const { pageErrors, consoleErrors } = attachErrorListeners(page);

      await page.goto('/');
      await page.locator(`#subjectDirectory [data-subject="${subject.id}"]`).click();
      await expect(page.locator('#lessonSelectScreen')).toBeVisible();

      const lessonButtons = page.locator('#lessonSelectGrid [data-lesson-choice]');
      await expect(lessonButtons).toHaveCount(15);

      // Open the first lesson
      await lessonButtons.first().click();
      await expect(page.locator(subject.screenId)).toBeVisible();

      // Wait briefly for Three.js / 2.5D canvas initialization
      await page.waitForTimeout(800);
      const hasCanvas = await page.locator(`${subject.screenId} canvas`).count();
      expect(hasCanvas).toBeGreaterThan(0);

      // Verify shared quiz panel is visible for first lesson of each subject (pilot + earth-layers)
      const quizPanel = page.locator(`[data-stem-quiz-panel="${subject.id}"]`);
      await expect(quizPanel).toBeVisible();
      const firstOption = quizPanel.locator('[data-quiz-answer="0"][data-quiz-choice="0"]');
      await firstOption.click();
      await expect(quizPanel.locator('.earth-quiz-feedback.is-visible')).toHaveCount(1);

      const savedProgress = await page.evaluate(() => localStorage.getItem('omnilab_quiz_progress_v1'));
      expect(savedProgress).toBeTruthy();

      await quizPanel.locator('[data-stem-quiz-reset]').click();
      await expect(quizPanel.locator('.earth-quiz-feedback.is-visible')).toHaveCount(0);

      expect(pageErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);
    });
  }
});
