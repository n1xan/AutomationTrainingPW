import { test, expect } from '@playwright/test';
import { loginAs } from './helpers/auth';
import path from 'path';

test.describe('New request wizard', () => {

  test.beforeEach(async ({ page }) => {
    
    await loginAs(page, 'Citizen');
    await page.getByRole('link', {name: 'New Request'}).click();
  });

  test('completes steps 1 and 2 with valid data', async ({ page }) => {
    // Step 1: details
    await expect(page.getByRole('heading', { name: 'Submit New Service Request', level: 1 })).toBeVisible();

    const title: string =  'Broken street light on Main St';
    const description: string = 'The lamp at no. 12 has been off for a week.';
    const category: string = 'Roads & Infrastructure';
    
    await page.getByRole('textbox', { name: 'Title' }).fill(title);
    await page.getByRole('textbox', { name: 'Description' }).fill(description);
    await page.getByRole('combobox').click();
    await page.getByRole('option', {name: category}).click();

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

    await page.getByTestId('cs-new-request-image-upload').setInputFiles(path.join(__dirname, 'test-files', 'screenshot.png'));

    await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check()
    await page.getByRole('button', { name: 'Next' }).click({force: true});

    await expect(page.getByRole('heading', { name: 'Review Your Request' })).toBeVisible();
    await expect(page.getByText(`Request Title: ${title}`)).toBeVisible();
    await expect(page.getByText(`Category: ${category}`)).toBeVisible();
    await expect(page.getByText('Priority: MEDIUM')).toBeVisible();
    await expect(page.getByText('Address: 12 Main St')).toBeVisible();
    await expect(page.getByText('City: City')).toBeVisible();
    await expect(page.getByText('Postal Code: 1000')).toBeVisible();
    await expect(page.getByText('Location Description: Location Description')).toBeVisible();
    await expect(page.getByText('The lamp at no. 12 has been')).toBeVisible();
    await expect(page.getByText('Preferred Contact Method: EMAIL')).toBeVisible();
    await expect(page.getByText('Email: test@test.com')).toBeVisible();
    await expect(page.getByText('Phone: 0000000000')).toBeVisible();
    await expect(page.getByText('Severity (1-10): 5/')).toBeVisible();
    await expect(page.getByText('Is this a recurring issue?: No')).toBeVisible();
    await expect(page.getByText('Do you have relevant permits?: No')).toBeVisible();
    await expect(page.getByText('Is this an emergency?: No')).toBeVisible();
    await expect(page.getByText('Date of Request: 12/14/')).toBeVisible();
    await page.getByRole('button', { name: 'Submit Request' }).click();

    // Verify request was Success - Your service request has been submitted successfully! Redirecting...
    
    
  })
});