import { test, expect} from './pages/fixtureForms';
import { PomForms } from './pages/pomFakerForm';

test('formPOM', async ({ page }) => {
    const pageForms = new PomForms(page);
    await page.goto("https://demoqa.com/automation-practice-form");
    await pageForms.fillForm();

});