import { expect, test } from 'playwright/test';

test.describe('JSON tool end-to-end flow', () => {
  test('formats JSON and supports tree search', async ({ page }) => {
    await page.goto('/tools/json/');

    await expect(page.getByRole('heading', { name: 'JSON Viewer', exact: true })).toBeVisible();

    const editor = page.locator('textarea').first();
    const rawJson = '{"name":"Playwright","features":["formatting","search"],"active":true}';

    await editor.fill(rawJson);
    await page.getByRole('button', { name: 'Format' }).click();

    await expect(editor).toHaveValue(`{
  "name": "Playwright",
  "features": [
    "formatting",
    "search"
  ],
  "active": true
}`);

    await page.getByRole('tab', { name: 'Tree' }).click();

    const searchField = page.getByPlaceholder('Search keys and values (strings, numbers, booleans, null)...');
    await searchField.fill('Playwright');

    await expect(page.getByText('1 match found')).toBeVisible();
    await expect(page.getByText(/Playwright/)).toBeVisible();
  });
});
