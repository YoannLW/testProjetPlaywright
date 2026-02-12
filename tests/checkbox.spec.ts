import { test, expect } from '@playwright/test';

test.describe('checkbox', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://demoqa.com/checkbox');
    });

    test("check desktop and see notes", async ({ page }) => {
        await page.getByRole('button', { name: 'Expand all' }).click();

        const desktopLabel = page.locator('label').filter({ hasText: 'Desktop' });
        await expect(desktopLabel).toBeVisible();

        await expect(page.locator('label').filter({ hasText: 'Notes' })).toBeVisible();

        await desktopLabel.click();

        await expect(page.locator('#tree-node-desktop')).toBeChecked();
    });
});
