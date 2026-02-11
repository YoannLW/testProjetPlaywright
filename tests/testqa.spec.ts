import {test, expect} from '@playwright/test';

test.beforeEach('test', async ({ page }) => {
    await page.goto('https://demoqa.com/elements');
});

test('text box', async ({ page }) => {
    await page.goto('https://demoqa.com/text-box');
    
    await page.locator('#userName').fill('Antonin Telle');
    await page.locator('#userEmail').fill('antonin.telle@email.com');
    await page.locator('#currentAddress').fill('Chez moi c\'est la rue yaya');
    await page.locator('#permanentAddress').fill('la meme');
    await page.locator('#submit').click();
    
    await expect(page.locator('#output')).toContainText('Antonin Telle');
    await expect(page.locator('#output')).toContainText('antonin.telle@email.com');
    await expect(page.locator('#output')).toContainText('Chez moi c\'est la rue yaya');
    await expect(page.locator('#output')).toContainText('la meme');

});

test('checkbox', async ({ page }) => {

    await page.goto('https://demoqa.com/checkbox');

    await page.getByRole('button', { name: 'Toggle' }).click();
    await page.locator('label').filter({ hasText: 'Desktop' }).getByRole('img').first().check();
    //await page.locator('label').filter({ hasText: 'Notes' }).getByRole('img').first().uncheck();

    await expect(page.locator('label').filter({ hasText: 'Desktop' }).getByRole('img').first()).toBeChecked();
    await page.locator('label').filter({ hasText: 'Desktop' }).getByRole('img').first().uncheck();
    await expect(page.locator('label').filter({ hasText: 'Desktop' }).getByRole('img').first()).not.toBeChecked();
});

test.describe('select options', () => {

    
    test("select menu", async ({page}) => {
    await page.goto('https://demoqa.com/select-menu');
    await page.locator('#oldSelectMenu').selectOption('Purple');
    await expect(page.locator('#oldSelectMenu')).toHaveValue('4');
    await page.locator('#oldSelectMenu').selectOption({ label: 'Blue' });
    await expect(page.locator('#oldSelectMenu')).toHaveValue('1');  

    });

    test('select multiple options', async ({page}) => {
    await page.goto('https://demoqa.com/select-menu');
    await page.locator('#cars').selectOption(['Volvo', 'Opel']);
    const selectedOptions = await page.locator('#cars option:checked').allTextContents();
    await expect(selectedOptions).toEqual(['Volvo', 'Opel']);
    });
});

test('automation : Pratice form', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    await page.locator('#firstName').fill('John');
    await page.locator('#lastName').fill('Doe');
    await page.locator('#userEmail').fill('test@mail.com');
    await page.getByText('Male', { exact: true }).check();
    await page.locator('#userNumber').fill('0123456789');
    await page.locator('#subjectsInput').fill('Mat');
    await page.locator('#react-select-2-option-0').click();
    await page.getByText('Sports').check();
    await page.locator('#currentAddress').fill('Lille');
    await page.locator('#state svg').click();
    await page.getByText('NCR', { exact: true }).click();
    await page.locator('#city svg').click();
    await page.getByText('Gurgaon', { exact: true }).click();
    await page.locator('#submit').click();
    await expect(
    page.locator('#example-modal-sizes-title-lg')
  ).toContainText('Thanks for submitting the form');
});

test('upload and download', async ({ page }) => {
    await page.goto('https://demoqa.com/upload-download');
    const downloadPromise = page.waitForEvent('download');

    await page.locator('#downloadButton').click();
    
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe('sampleFile.jpeg');
});