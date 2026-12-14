import { test, expect } from '@playwright/test';
import { loginAs } from './helpers/auth';

test.describe('New request wizard', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, 'Citizen');
    await page.getByRole('link', {name: 'New Request'}).click();
  });

  test('completes steps 1 and 2 with valid data', async ({ page }) => {
    // Step 1: details
   

    // Step 2: 
    

    // Step 3
    

    //TODO: add file upload:
    // upload: no file dialog needed
    // await page.getByLabel('Attach photos').setInputFiles([
    //   'test-data/pothole.jpg',
    //   'test-data/street.png',
    // ]);
    // await page.getByLabel('Attach photos').setInputFiles([]);   // remove

  });
});





















    // // Step 2: location
    // await expect(page.getByRole('heading', { name: /Location/ })).toBeVisible();
    // await page.getByRole('textbox', { name: 'Address' }).fill('12 Main St');
    // await page.getByRole('textbox', { name: 'Postcode' }).fill('9000');
    // await page.getByRole('button', { name: 'Next' }).click();

    // // We reached step 3
    // await expect(page.getByRole('heading', { name: /Step 3|Contact/ })).toBeVisible();