import { test, expect} from './pages/fixtureForms';
import { PomForms } from './pages/pomForms';

test.beforeEach('test', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
});


test('Pom page test', async ({ page }) => {
    const formPage = new PomForms(page);
    await formPage.fillForm();

    await expect(formPage.modalContent).toBeVisible();
});
