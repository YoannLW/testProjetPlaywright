import {test, expect} from '@playwright/test';

test.beforeEach(async ({page}) => {
        await page.goto('https://demoqa.com/select-menu/');
    });

test("select menu", async ({page}) => {

    await page.locator('#oldSelectMenu').selectOption('Purple');
    await expect(page.locator('#oldSelectMenu')).toHaveValue('4');
    await page.locator('#oldSelectMenu').selectOption({ label: 'Blue' });
    await expect(page.locator('#oldSelectMenu')).toHaveValue('1');  

});

test('select multiple options', async ({page}) => {

    await page.locator('#cars').selectOption(['Volvo', 'Opel']);
    const selectedOptions = await page.locator('#cars option:checked').allTextContents();
    await expect(selectedOptions).toEqual(['Volvo', 'Opel']);
});