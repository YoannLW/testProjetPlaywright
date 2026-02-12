import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
});

test('formulaire : Pratice form', async ({ page }) => {
  await page.locator('#firstName').fill('John');
  await page.locator('#lastName').fill('Doe');
  await page.locator('#userEmail').fill('test@mail.com');
  await page.getByText('Male', { exact: true }).check();
  await page.locator('#userNumber').fill('0123456789');
  await page.locator('#subjectsInput').fill('Mat');
  await page.getByText('Maths', { exact: true }).click();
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