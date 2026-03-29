import { expect, test } from 'playwright/test';

test.describe('HTML editor end-to-end flow', () => {
  test('updates the live preview from code mode', async ({ page }) => {
    await page.goto('/tools/html/');

    await page.getByRole('button', { name: 'Blank Document' }).click();

    const codeEditor = page.locator('textarea').first();
    const htmlDocument = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Playwright HTML</title>
</head>
<body>
  <main>
    <h1>Playwright HTML</h1>
    <p>Generated from code mode.</p>
  </main>
</body>
</html>`;

    await codeEditor.fill(htmlDocument);

    await expect(page.getByRole('heading', { name: 'Playwright HTML', exact: true })).toBeVisible();
    await expect(page.getByText('Generated from code mode.', { exact: true })).toBeVisible();
  });
});
