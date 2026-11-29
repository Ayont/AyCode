import { expect } from '@playwright/test';

// These actions use the installed application's real renderer and bridge. They
// never consent to provider installation, log in, send a chat, or load a vault.
export async function verifyWindowsShell(app, page, project, { firstStart = false } = {}) {
  if (!project?.name) throw new Error('Missing isolated project identity.');
  await page.evaluate(() => window.aycode.updateSettings({ locale: 'en' }));
  const onboarding = page.locator('.onboarding');
  if (firstStart) {
    await expect(onboarding).toBeVisible({ timeout: 30_000 });
    await expect(onboarding.getByRole('list', { name: 'Steps of the introduction', exact: true })
      .getByRole('listitem')).toHaveCount(3);
    await onboarding.getByRole('button', { name: 'Set up an agent', exact: true }).click();
    await expect(onboarding.getByRole('heading', { name: 'Your agents', exact: true })).toBeVisible();
    await onboarding.getByRole('button', { name: 'Back', exact: true }).click();
    await onboarding.getByRole('button', { name: 'Skip introduction', exact: true }).click();
  }
  await expect(onboarding).toHaveCount(0);

  async function assertHiddenMenu() {
    await expect.poll(() => app.evaluate(({ BrowserWindow }) => {
      const windows = BrowserWindow.getAllWindows().filter(window => window.isVisible());
      return windows.length > 0 && windows.every(window =>
        window.isMenuBarAutoHide() && !window.isMenuBarVisible());
    }), { timeout: 15_000 }).toBe(true);
  }
  await assertHiddenMenu();
  // Rebuilding the native menu after a language change must not restore its row.
  await page.evaluate(() => window.aycode.updateSettings({ locale: 'de' }));
  await expect(page.getByRole('navigation', { name: 'Bereiche', exact: true })).toBeVisible();
  await assertHiddenMenu();
  await page.evaluate(() => window.aycode.updateSettings({ locale: 'en' }));

  const navigation = page.getByRole('navigation', { name: 'Areas', exact: true });
  await expect(navigation).toBeVisible();
  // The areas behind "More": a menu since 7.4.10 ("More areas"), a group before ("More sections").
  const more = navigation.getByRole('button', { name: /^More (?:areas|sections)/ });
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await navigation.getByRole('button', { name: /^Projects(?:,|$)/ }).click();
  await expect(page.locator('.projects')).toBeVisible();
  // Since 7.4.12 the overview lists projects as rows ("Open <name>") that open the project's page, and
  // "New chat" sits in that page's header; before, every project card had a "New chat in <name>" button.
  await expect(page.locator('.project-row, .project-card').first()).toBeVisible();
  const pageFlow = (await page.locator('.project-row').count()) > 0;
  const startChat = async () => {
    if (pageFlow) {
      await page.locator('.project-row').getByRole('button', { name: `Open ${project.name}`, exact: true }).click();
      await expect(page.locator('.project-page h1')).toHaveText(project.name);
      await page.locator('.project-page__head').getByRole('button', { name: 'New chat', exact: true }).click();
    } else {
      await page.locator('.project-card').getByRole('button', {
        name: `New chat in ${project.name}`, exact: true,
      }).click();
    }
  };
  // One step back from a started chat: the project's page, or (before 7.4.12) the overview itself.
  const oneStepBack = page.locator(pageFlow ? '.project-page' : '.projects');
  await startChat();
  const composer = page.getByRole('textbox', { name: 'What shall we start with?', exact: true });
  await expect(composer).toBeFocused();
  await composer.fill('Local Windows navigation fixture. Do not send.');
  const back = page.locator('.sidebar__header').getByRole('button', { name: 'Back', exact: true });
  await back.click();
  await expect(oneStepBack).toBeVisible();
  // A second Back leaves the project's page for the overview.
  if (pageFlow) await back.click();
  await expect(page.locator('.projects')).toBeVisible();
  await startChat();
  await expect(composer).toHaveValue('Local Windows navigation fixture. Do not send.');

  // Windows' real Control shortcut must still restore a hidden sidebar, and
  // Alt+Left belongs to navigation only after the text field relinquishes focus.
  await page.keyboard.press('Control+b');
  await expect(page.locator('.sidebar')).toBeHidden();
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('Alt+ArrowLeft');
  await expect(oneStepBack).toBeVisible();
  await page.keyboard.press('Control+b');
  await expect(page.locator('.sidebar')).toBeVisible();
  // "More" opens and closes its areas.
  await more.click();
  await expect(more).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  // The graph is an icon of the row, behind "More" in Extended/pre-9.0 builds, or reached via Control+G
  // in 9.0's default mode where "More" opens Usage and History as menuitemradio entries.
  const graph = navigation.getByRole('button', { name: /^Graph(?:,|\s|$)/ });
  if (await graph.count() > 0) {
    await graph.click();
  } else {
    await more.click();
    const graphItem = page.getByRole('menuitem', { name: /^Graph(?:,|\s|$)/ })
      .or(page.getByRole('menuitemradio', { name: /^Graph(?:,|\s|$)/ }));
    if (await graphItem.count() > 0) {
      await graphItem.click();
    } else {
      await page.getByRole('menuitemradio', { name: /^Usage(?:,|\s|$)/ }).click();
      await expect(page.locator('.usage')).toBeVisible();
      await back.click();
      await expect(oneStepBack).toBeVisible();
      await expect(more).toHaveAttribute('aria-expanded', 'false');
      await page.keyboard.press('Control+g');
    }
  }
  await expect(page.locator('.graph-view')).toBeVisible();
  await back.click();
  await expect(oneStepBack).toBeVisible();
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await assertHiddenMenu();
  return { firstStart, hiddenNativeMenu: true, languageMenuRebuild: true,
    directProjectChat: true, draftPreserved: true, backButton: true,
    controlSidebarShortcut: true, altLeftNavigation: true, discoverableGraph: true };
}
