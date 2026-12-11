import { test, expect } from '@playwright/test';
import { loginAs } from './helpers/auth';

test.describe('New request wizard', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page, 'Citizen');
    await page.getByRole('link', {name: 'New Request'}).click();
  });

  test('completes steps 1 and 2 with valid data', async ({ page }) => {
    // Step 1: details
    await expect(page.getByRole('heading', { name: 'Submit New Service Request', level: 1 })).toBeVisible();

    await page.getByRole('textbox', { name: 'Title' }).fill('Broken street light on Main St');
    await page.getByRole('textbox', { name: 'Description' }).fill('The lamp at no. 12 has been off for a week.');
    await page.getByRole('combobox').click();
    await page.getByRole('option', {name: 'Roads & Infrastructure'}).click();

    await page.getByRole('button', { name: 'Next' }).click();

    // Step 2: 
    await expect(page.getByRole('heading', { name: "Location Details", exact:true })).toBeVisible();
    await page.getByRole('textbox', { name: 'Street Address' }).fill('12 Main St');
    await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
    await page.getByRole('textbox', { name: 'Postal Code' }).fill('1000');
    await page.getByRole('textbox', { name: 'Location Description' }).fill('City Center');

    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page.getByRole('heading', { name: "Contact Information", exact:true })).toBeVisible();

    // Step 3
    await page.getByRole('textbox', { name: 'Email' }).fill('test@email.com');
    await page.getByRole('textbox', { name: 'Phone' }).fill('8888888888888888');
    
    await page.getByRole('button', { name: 'Next' }).click({force:true});

    await expect(page.getByRole('heading', { name: "Additional Details", exact:true })).toBeVisible();

    //TODO: add file upload:
    // upload: no file dialog needed
    // await page.getByLabel('Attach photos').setInputFiles([
    //   'test-data/pothole.jpg',
    //   'test-data/street.png',
    // ]);
    // await page.getByLabel('Attach photos').setInputFiles([]);   // remove

    await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check()
    await page.getByRole('button', { name: 'Next' }).click();
  });
});





















    // // Step 2: location
    // await expect(page.getByRole('heading', { name: /Location/ })).toBeVisible();
    // await page.getByRole('textbox', { name: 'Address' }).fill('12 Main St');
    // await page.getByRole('textbox', { name: 'Postcode' }).fill('9000');
    // await page.getByRole('button', { name: 'Next' }).click();

    // // We reached step 3
    // await expect(page.getByRole('heading', { name: /Step 3|Contact/ })).toBeVisible();