import { expect, test } from 'playwright/test';

test.describe('Code diff end-to-end flow', () => {
  test('compares, swaps, and clears code samples', async ({ page }) => {
    await page.goto('/tools/code-diff/');

    const originalEditor = page.getByPlaceholder('Paste your original code here...');
    const modifiedEditor = page.getByPlaceholder('Paste your modified code here...');

    const originalCode = `const version = 1;
console.log(version);`;
    const modifiedCode = `const version = 2;
console.log(version);`;

    await originalEditor.fill(originalCode);
    await modifiedEditor.fill(modifiedCode);

    await expect(page.getByText(/1 changes/)).toBeVisible();
    await expect(page.getByText(/0 additions/)).toBeVisible();
    await expect(page.getByText(/0 deletions/)).toBeVisible();

    await page.getByRole('button', { name: 'Swap Code' }).click();
    await expect(originalEditor).toHaveValue(modifiedCode);
    await expect(modifiedEditor).toHaveValue(originalCode);

    await page.getByRole('button', { name: 'Clear All' }).click();
    await expect(originalEditor).toHaveValue('');
    await expect(modifiedEditor).toHaveValue('');
  });
});
