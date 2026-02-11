import {test, expect} from '@playwright/test';

test.describe('text box', () => {
  
    test.beforeEach(async ({page}) => {
        await page.goto('https://demoqa.com/text-box/');
    });
    
    test("text box", async ({page}) => {
        await page.locator('#userName').fill("John Doe");
        expect(page.locator('#userName')).toHaveValue("John Doe");

        await page.locator('#userEmail').fill("myemail@email.com");
        expect(page.locator('#userEmail')).toHaveValue("myemail@email.com");

        await page.locator('#currentAddress').fill("123 Main St, Anytown, USA");
        expect(page.locator('#currentAddress')).toHaveValue("123 Main St, Anytown, USA");

        await page.locator('#permanentAddress').fill("456 Elm St, Othertown, USA");
        expect(page.locator('#permanentAddress')).toHaveValue("456 Elm St, Othertown, USA");

        await page.locator('#submit').click();
        await expect(page.locator('#output')).toBeVisible();
    });
});