import { expect, test } from 'playwright/test';

test.describe('MyDebugTools smoke tests', () => {
  test('homepage highlights the app and key navigation', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/MyDebugTools/i);
    await expect(page.getByRole('heading', { name: /Developer Tools/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Browse Tools/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /JSON Formatter/i })).toBeVisible();
  });

  test('markdown drafts can be saved and restored locally', async ({ page }) => {
    const draft = `# Playwright Draft\n\nThis draft was saved by an end-to-end test.`;

    await page.goto('/tools/markdown/');

    const editor = page.getByLabel('Editor');
    await expect(page.getByRole('heading', { name: 'Markdown Preview', exact: true })).toBeVisible();

    await editor.fill(draft);
    await expect(page.getByText('Unsaved changes')).toBeVisible();

    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Saved locally', { exact: true })).toBeVisible();

    await expect
      .poll(() =>
        page.evaluate(() => window.localStorage.getItem('mydebugtools:markdown-preview:draft'))
      )
      .toContain('Playwright Draft');

    await page.reload();

    await expect(editor).toHaveValue(draft);
    await expect(page.getByText('Saved locally', { exact: true })).toBeVisible();
  });
});
