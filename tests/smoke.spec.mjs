import { test, expect } from '@playwright/test';

const LANGUAGES = ['vi', 'en', 'zh', 'ja', 'ko', 'fr'];
const STEM_SUBJECTS = [
  { id: 'astronomy', screenId: '#astronomyScreen', inSimRoom: false },
  { id: 'nuclear', screenId: '#nuclearScreen', inSimRoom: false },
  { id: 'earth', screenId: '#earthScreen', inSimRoom: true },
  { id: 'physics', screenId: '#physicsScreen', inSimRoom: true },
  { id: 'biology', screenId: '#biologyScreen', inSimRoom: true }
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
    await page.locator('#heroStartBtn').click();
    await page.locator('#subjectDirectory [data-subject="chemistry"]').click();
    await expect(page.locator('#labApp')).toBeVisible();

    // Run default or selected reaction via #startBtn
    await expect(page.locator('#startBtn')).toBeVisible();
    await page.locator('#startBtn').click();
    await page.waitForTimeout(300);

    await page.locator('#homeBtn').click();
    await expect(page.locator('#homeScreen')).toBeVisible();

    const savedLearning = await page.evaluate(() => localStorage.getItem('omnilab_learning_progress_v1'));
    expect(savedLearning).toBeTruthy();
    const parsedLearning = JSON.parse(savedLearning);
    expect(parsedLearning.chemistryPairs.length).toBeGreaterThan(0);
    expect(parsedLearning.lastSession?.type).toBe('chemistry');

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('spatial navigation hub fits 1280x720 cleanly and breadcrumb + progress work', async ({ page }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    // Welcome screen hides breadcrumb
    await expect(page.locator('#homeScreen')).toBeVisible();
    await expect(page.locator('#labBreadcrumb')).toBeHidden();

    // Enter 3x3 Spatial Navigation Hub
    await page.locator('#heroStartBtn').click();
    await expect(page.locator('#subjectDirectory')).toBeVisible();
    await expect(page.locator('#labBreadcrumb')).toBeVisible();
    await expect(page.locator('#crumbHubBtn')).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('#observeModeBtn')).toContainText('Quan sát phòng thí nghiệm');

    // Verify all 4 cards + #observeModeBtn fit inside [0, 720] vertically and match 3x3 cross symmetry
    const assertHubFitsAndCrossSymmetry = async () => {
      const layout = await page.evaluate(() => {
        const readBox = (selector) => {
          const el = document.querySelector(selector);
          const r = el.getBoundingClientRect();
          return {
            top: r.top,
            bottom: r.bottom,
            left: r.left,
            right: r.right,
            width: r.width,
            height: r.height,
            cx: r.left + r.width / 2,
            cy: r.top + r.height / 2
          };
        };
        return {
          astro: readBox('#subjectDirectory [data-subject="astronomy"]'),
          chem: readBox('#subjectDirectory [data-subject="chemistry"]'),
          earth: readBox('#subjectDirectory [data-subject="simulation"]'),
          nuc: readBox('#subjectDirectory [data-subject="nuclear"]'),
          center: readBox('#subjectDirectory .section-heading'),
          observe: readBox('#observeModeBtn')
        };
      });

      for (const key of ['astro', 'chem', 'earth', 'nuc', 'center', 'observe']) {
        expect(layout[key].top).toBeGreaterThanOrEqual(0);
        expect(layout[key].bottom).toBeLessThanOrEqual(720);
      }

      // 3x3 cross symmetry: astro top, chem left, earth right, nuc bottom, center in middle
      expect(layout.astro.bottom).toBeLessThan(layout.center.top + 10);
      expect(layout.nuc.top).toBeGreaterThan(layout.center.bottom - 10);
      expect(layout.chem.right).toBeLessThan(layout.center.left + 10);
      expect(layout.earth.left).toBeGreaterThan(layout.center.right - 10);
      expect(Math.abs(layout.astro.cx - layout.nuc.cx)).toBeLessThan(8);
      expect(Math.abs(layout.astro.cx - layout.center.cx)).toBeLessThan(8);
      expect(Math.abs(layout.chem.cy - layout.earth.cy)).toBeLessThan(8);
      expect(Math.abs(layout.chem.height - layout.earth.height)).toBeLessThan(8);
      expect(Math.abs(layout.astro.height - layout.nuc.height)).toBeLessThan(8);
    };

    await assertHubFitsAndCrossSymmetry();

    // Open a STEM subject -> Lesson Picker shows breadcrumb, open lesson records progress
    await page.locator('#subjectDirectory [data-subject="astronomy"]').click();
    await expect(page.locator('#lessonSelectScreen')).toBeVisible();
    await expect(page.locator('#labBreadcrumb')).toBeVisible();
    await expect(page.locator('#crumbCurrentLabel')).toBeVisible();

    await page.locator('#lessonSelectGrid [data-lesson-choice]').first().click();
    await expect(page.locator('#astronomyScreen')).toBeVisible();

    const savedLearning = await page.evaluate(() => localStorage.getItem('omnilab_learning_progress_v1'));
    expect(savedLearning).toBeTruthy();
    const parsed = JSON.parse(savedLearning);
    expect(parsed.visitedLessons.astronomy.length).toBeGreaterThan(0);
    expect(parsed.lastSession).toEqual({ type: 'stem', subject: 'astronomy', lessonIndex: 0 });

    // Breadcrumb hub action returns cleanly to #subjectDirectory with #continueLearningBtn visible
    await page.locator('#labBreadcrumb [data-crumb-action="hub"]').click();
    await expect(page.locator('#homeScreen')).toBeVisible();
    await expect(page.locator('#subjectDirectory')).toBeVisible();
    await expect(page.locator('body')).toHaveClass(/home-exploring/);
    await expect(page.locator('#continueLearningBtn')).toBeVisible();
    await expect(page.locator('[data-subject-progress="astronomy"]')).toContainText('1/15');

    // Re-verify hub still fits inside 1280x720 even with #continueLearningBtn visible
    await assertHubFitsAndCrossSymmetry();

    // Clicking #continueLearningBtn restores the last visited session
    await page.locator('#continueLearningBtn').click();
    await expect(page.locator('#astronomyScreen')).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  for (const subject of STEM_SUBJECTS) {
    test(`opens ${subject.id} lessons and initializes 3D/2.5D stage without console errors`, async ({ page }) => {
      const { pageErrors, consoleErrors } = attachErrorListeners(page);

      await page.goto('/');
      await page.locator('#heroStartBtn').click();
      if (subject.inSimRoom) {
        await page.locator('#subjectDirectory [data-subject="simulation"]').click();
        await expect(page.locator('#simulationRoomScreen')).toBeVisible();
        await page.locator(`#simulationRoomScreen [data-sim-preview="${subject.id}"]`).click();
        await page.locator(`#simulationRoomScreen [data-sim-domain="${subject.id}"]`).click();
      } else {
        await page.locator(`#subjectDirectory [data-subject="${subject.id}"]`).click();
      }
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

  test('Phase 1-2: display mode toggle, Escape closes settings, library search, workflow prediction, and dark surfaces', async ({ page }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    // Global Escape key closes #settingsPopover
    await page.locator('#settingsBtn').click();
    await expect(page.locator('#settingsPopover')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#settingsPopover')).toBeHidden();

    // #displayModeBtn switches body to display-focus-mode (2x2 #subjectDirectory directly) and back
    const displayModeBtn = page.locator('#displayModeBtn');
    await expect(displayModeBtn).toBeVisible();
    await expect(page.locator('body')).not.toHaveClass(/display-focus-mode/);

    await displayModeBtn.click();
    await expect(page.locator('body')).toHaveClass(/display-focus-mode/);
    await expect(displayModeBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#subjectDirectory')).toBeVisible();

    const focusGridBoxes = await page.evaluate(() => {
      return ['#subjectDirectory [data-subject="chemistry"]', '#subjectDirectory [data-subject="astronomy"]', '#subjectDirectory [data-subject="nuclear"]', '#subjectDirectory [data-subject="simulation"]']
        .map(sel => {
          const r = document.querySelector(sel).getBoundingClientRect();
          return { top: Math.round(r.top), left: Math.round(r.left) };
        });
    });
    // 2x2 grid: row 1 (chem, astro) share top, row 2 (nuc, earth) share top below row 1
    expect(Math.abs(focusGridBoxes[0].top - focusGridBoxes[1].top)).toBeLessThan(8);
    expect(Math.abs(focusGridBoxes[2].top - focusGridBoxes[3].top)).toBeLessThan(8);
    expect(focusGridBoxes[2].top).toBeGreaterThan(focusGridBoxes[0].top + 40);

    await displayModeBtn.click();
    await expect(page.locator('body')).not.toHaveClass(/display-focus-mode/);
    await expect(displayModeBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#subjectDirectory')).toBeVisible();

    // #lessonSearchInput filters #lessonSelectGrid cards and clearing restores all 15
    await page.locator('#subjectDirectory [data-subject="nuclear"]').click();
    await expect(page.locator('#lessonSelectScreen')).toBeVisible();

    const visibleCards = page.locator('#lessonSelectGrid .lesson-choice-card:not([hidden])');
    await expect(visibleCards).toHaveCount(15);

    const searchInput = page.locator('#lessonSearchInput');
    await searchInput.fill('lò');
    const filteredCount = await visibleCards.count();
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThan(15);

    await searchInput.fill('');
    await expect(visibleCards).toHaveCount(15);

    // Open first nuclear lesson -> verify 6-step workflow prediction + dark STEM surfaces
    await visibleCards.first().click();
    await expect(page.locator('#nuclearScreen')).toBeVisible();

    const stemWorkflow = page.locator('[data-workspace-workflow="nuclear"]');
    await expect(stemWorkflow).toBeVisible();
    await stemWorkflow.locator('[data-predict-choice="up"]').click();
    await expect(stemWorkflow.locator('[data-predict-choice="up"]')).toHaveAttribute('aria-pressed', 'true');
    const stemFeedback = stemWorkflow.locator('[data-prediction-feedback]');
    await expect(stemFeedback).toBeVisible();
    expect((await stemFeedback.textContent())?.trim().length).toBeGreaterThan(0);

    const isDarkColor = (rgbString) => {
      const m = rgbString.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (!m) return false;
      const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
      const a = m[4] !== undefined ? Number(m[4]) : 1;
      if (a === 0) return false;
      return r < 90 && g < 110 && b < 130;
    };

    const stemBgs = await page.evaluate(() => ({
      note: getComputedStyle(document.querySelector('#nuclearScreen .stem-note')).backgroundColor,
      detail: getComputedStyle(document.querySelector('#nuclearScreen .subject-detail')).backgroundColor
    }));
    expect(isDarkColor(stemBgs.note)).toBe(true);
    expect(isDarkColor(stemBgs.detail)).toBe(true);

    // Switch to Chemistry workspace -> verify dark .chem-input & .equation-box + workflow prediction
    await page.locator('#labBreadcrumb [data-crumb-action="hub"]').click();
    await page.locator('#subjectDirectory [data-subject="chemistry"]').click();
    await expect(page.locator('#labApp')).toBeVisible();

    const chemWorkflow = page.locator('[data-workspace-workflow="chemistry"]');
    await chemWorkflow.locator('[data-predict-choice="down"]').click();
    await expect(chemWorkflow.locator('[data-prediction-feedback]')).toBeVisible();

    const chemBgs = await page.evaluate(() => ({
      input: getComputedStyle(document.querySelector('#labApp .chem-input')).backgroundColor,
      eq: getComputedStyle(document.querySelector('#labApp .equation-box')).backgroundColor
    }));
    expect(isDarkColor(chemBgs.input)).toBe(true);
    expect(isDarkColor(chemBgs.eq)).toBe(true);

    // Return to Spatial Hub -> enter Observe Mode -> verify #labCrossHud removed and 4 hover-expand arrows visible
    await page.locator('#labBreadcrumb [data-crumb-action="hub"]').click();
    await page.locator('#observeModeBtn').click();
    await expect(page.locator('#labCrossHud')).toHaveCount(0);
    await expect(page.locator('#observeWaypoints')).toBeVisible();
    await expect(page.locator('.observe-wp')).toHaveCount(4);
    const chemArrowLabel = page.locator('.observe-wp-chem .observe-wp-label');
    expect(await chemArrowLabel.evaluate(el => getComputedStyle(el).opacity)).toBe('0');
    await page.locator('.observe-wp-chem').hover();
    await page.waitForTimeout(350);
    expect(await chemArrowLabel.evaluate(el => parseFloat(getComputedStyle(el).opacity))).toBeGreaterThan(0.8);
    // Enter Chemistry via arrow -> only 1 room-positioned return button ("Trở về sảnh chính") remains visible
    await page.locator('.observe-wp-chem').click();
    await expect(page.locator('#observeWaypoints')).toHaveAttribute('data-room', 'chemistry');
    await expect(page.locator('.observe-wp:visible')).toHaveCount(1);
    const returnBtn = page.locator('.observe-wp-chem.is-return');
    await expect(returnBtn).toBeVisible();
    await expect(returnBtn.locator('.observe-wp-label')).toHaveText('Trở về sảnh chính');
    expect((await returnBtn.boundingBox()).x).toBeGreaterThan(640);
    await returnBtn.click();
    await expect(page.locator('#observeWaypoints')).toHaveAttribute('data-room', 'home');
    await expect(page.locator('.observe-wp:visible')).toHaveCount(4);

    // Enter Simulation Room via Observe arrow -> switch 3D Hologram across Earth, Physics, Biology
    await page.locator('.observe-wp-earth').click();
    await expect(page.locator('#observeWaypoints')).toHaveAttribute('data-room', 'earth');
    await expect(page.locator('#observeHoloBar')).toBeVisible();
    await page.locator('#observeHoloBar [data-holo-switch="physics"]').click();
    expect(await page.evaluate(() => window.OmniLabBackdrop?.getHologramMode?.())).toBe('physics');
    await page.locator('#observeHoloBar [data-holo-switch="biology"]').click();
    expect(await page.evaluate(() => window.OmniLabBackdrop?.getHologramMode?.())).toBe('biology');
    await page.locator('.observe-wp-earth.is-return').click();
    await expect(page.locator('#observeWaypoints')).toHaveAttribute('data-room', 'home');

    await page.locator('#exitObserveBtn').click();
    await expect(page.locator('#observeWaypoints')).toBeHidden();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('3D model interactions: orbit drag, wheel zoom, component select/overview, and earth-layers controls', async ({ page }) => {
    const { pageErrors, consoleErrors } = attachErrorListeners(page);
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    // Open Astronomy -> first lesson (proton-proton)
    await page.locator('#heroStartBtn').click();
    await page.locator('#subjectDirectory [data-subject="astronomy"]').click();
    await page.locator('#lessonSelectGrid [data-lesson-choice]').first().click();
    await expect(page.locator('#astronomyScreen')).toBeVisible();

    const astroStage = page.locator('#astronomyScreen .subject-canvas-stage');
    await expect(astroStage).toHaveClass(/has-3d/, { timeout: 10000 });

    // Orbit drag + wheel zoom
    const box = await astroStage.boundingBox();
    expect(box).toBeTruthy();
    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.62, box.y + box.height * 0.42, { steps: 6 });
    await page.mouse.up();
    await page.mouse.wheel(0, -180);
    await page.waitForTimeout(200);

    // Component label selection -> card opens -> overview closes card
    const firstCompBtn = astroStage.locator('.subject-component-label:visible').first();
    await expect(firstCompBtn).toBeVisible({ timeout: 5000 });
    await firstCompBtn.click();
    const card = astroStage.locator('[data-component-card]');
    await expect(card).toBeVisible();
    await card.locator('[data-component-overview]').click();
    await expect(card).toBeHidden();

    // Switch to Simulation Room -> Earth -> earth-layers lesson and test mode/cut/layer interactions
    await page.locator('#labBreadcrumb [data-crumb-action="hub"]').click();
    await page.locator('#subjectDirectory [data-subject="simulation"]').click();
    await expect(page.locator('#simulationRoomScreen')).toBeVisible();
    await page.locator('#simulationRoomScreen [data-sim-domain="earth"]').click();
    await page.locator('#lessonSelectGrid [data-lesson-choice]').first().click();
    await expect(page.locator('#earthScreen')).toBeVisible();

    const earthStage = page.locator('#earthScreen .subject-canvas-stage');
    await expect(earthStage).toHaveClass(/has-3d/, { timeout: 10000 });

    // Hover & click on 3D globe + switch cut & mode
    const earthBox = await earthStage.boundingBox();
    await page.mouse.move(earthBox.x + earthBox.width * 0.5, earthBox.y + earthBox.height * 0.5);
    await page.waitForTimeout(100);
    await page.mouse.click(earthBox.x + earthBox.width * 0.5, earthBox.y + earthBox.height * 0.5);

    const cutHalfBtn = page.locator('#earthScreen [data-earth-cut="0.5"]');
    await cutHalfBtn.click();
    await expect(cutHalfBtn).toHaveAttribute('aria-pressed', 'true');

    const seismicBtn = page.locator('#earthScreen [data-earth-mode="seismic"]');
    await seismicBtn.click();
    await expect(seismicBtn).toHaveAttribute('aria-pressed', 'true');

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});
