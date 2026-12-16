import { test, expect} from '@playwright/test';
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
    const priority: string = 'MEDIUM';
    const streetAddress: string = '12 Main St';
    const city: string = 'Sofia';
    const postalCode: string = '1000';
    const locationDescription: string = 'City Center';
    const contactMethod: string = 'EMAIL';
    const email: string = 'test@email.com';
    const phone: string = '8888888888888888';
    const severity: string = '5';
    const isRecurring: boolean = false;
    const hasPermits: boolean = false;
    const isEmergency: boolean = false;
    const uploadFile: string = path.join(__dirname, 'test-files', 'screenshot.png');
    const requestDate: string = new Date().toLocaleDateString('en-US');

    await page.getByRole('textbox', { name: 'Title' }).fill(title);
    await page.getByRole('textbox', { name: 'Description' }).fill(description);
    await page.getByRole('combobox').click();
    await page.getByRole('option', {name: category}).click();

    await page.getByRole('button', { name: 'Next' }).click();

    // Step 2: 
    await expect(page.getByRole('heading', { name: "Location Details", exact:true })).toBeVisible();
    await page.getByRole('textbox', { name: 'Street Address' }).fill(streetAddress);
    await page.getByRole('textbox', { name: 'City' }).fill(city);
    await page.getByRole('textbox', { name: 'Postal Code' }).fill(postalCode);
    await page.getByRole('textbox', { name: 'Location Description' }).fill(locationDescription);

    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page.getByRole('heading', { name: "Contact Information", exact:true })).toBeVisible();

    // Step 3
    
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'Phone' }).fill(phone);
    
    await page.getByRole('button', { name: 'Next' }).click({force:true});

    await expect(page.getByRole('heading', { name: "Additional Details", exact:true })).toBeVisible();

    await page.getByTestId('cs-new-request-image-upload').setInputFiles(uploadFile);

    await page.getByRole('checkbox', { name: 'I agree to the terms and conditions' }).check()
    await page.getByRole('button', { name: 'Next' }).click({force: true});

    await expect(page.getByRole('heading', { name: 'Review Your Request' })).toBeVisible();
    await expect(page.getByText(`Request Title: ${title}`)).toBeVisible();
    await expect(page.getByText(`Category: ${category}`)).toBeVisible();
    await expect(page.getByText(`Priority: ${priority}`)).toBeVisible();
    await expect(page.getByText(`Address: ${streetAddress}`)).toBeVisible();
    await expect(page.getByText(`City: ${city}`)).toBeVisible();
    await expect(page.getByText(`Postal Code: ${postalCode}`)).toBeVisible();
    await expect(page.getByText(`Location Description: ${locationDescription}`)).toBeVisible();

    // Step 4
    await expect(page.getByText(description)).toBeVisible();
    await expect(page.getByText(`Preferred Contact Method: ${contactMethod}`)).toBeVisible();
    await expect(page.getByText(`Email: ${email}`)).toBeVisible();
    await expect(page.getByText(`Phone: ${phone}`)).toBeVisible();
    await expect(page.getByText(`Severity (1-10): ${severity}/`)).toBeVisible();
    await expect(page.getByText(`Is this a recurring issue?: ${isRecurring ? 'Yes' : 'No'}`)).toBeVisible();
    await expect(page.getByText(`Do you have relevant permits?: ${hasPermits ? 'Yes' : 'No'}`)).toBeVisible();
    await expect(page.getByText(`Is this an emergency?: ${isEmergency ? 'Yes' : 'No'}`)).toBeVisible();
    await expect(page.getByText(`Date of Request: ${requestDate}`)).toBeVisible();
    
    // Submit Request
    const requestsResponsePromise = page.waitForResponse(response =>
      response.url().includes('/requests') && response.request().method() === 'POST');
    await page.getByRole('button', { name: 'Submit Request' }).click();

    // Verify request was Success - Your service request has been submitted successfully! Redirecting...
    const requestsResponse = await requestsResponsePromise;
    expect(requestsResponse.ok()).toBeTruthy();

  })
});