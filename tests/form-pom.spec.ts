import { test } from '@playwright/test';
import { PomForms } from './pages/pomForms';

test('formPOM', async ({ page }) => {
    const pageForms = new PomForms(page);
    await page.goto("https://demoqa.com/automation-practice-form");
    await pageForms.fillForm();

});