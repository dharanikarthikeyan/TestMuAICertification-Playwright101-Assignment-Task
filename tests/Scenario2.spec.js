import { test, expect } from '@playwright/test';

test('input-form-demo page validation', async ({ page }) => {
  await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/');
  
  await page.getByRole('textbox', { name: 'Name' }).fill('dharanii');

  await page.getByRole('textbox', { name: 'Email*' }).fill('dharanii@testmuai.com');


  await page.getByRole('textbox', { name: 'Password*' }).fill('test123');

  await page.getByRole('textbox', { name: 'Company' }).fill('tryypvt.ltd');


  await page.getByRole('textbox', { name: 'Website' }).fill('moveon.com');
  
  await page.getByRole('combobox').selectOption('BR');

  await page.getByRole('textbox', { name: 'City', exact: true }).fill('valcano');

  await page.getByRole('textbox', { name: 'Address 1' }).fill('caring');

  await page.getByRole('textbox', { name: 'Address 2' }).fill('happyhomes');

  await page.getByRole('textbox', { name: 'City* State*' }).fill('happystates');
  
  await page.getByRole('textbox', { name: 'Zip Code*' }).fill('600000');
  await page.getByRole('button', { name: 'Submit' }).click();


  await expect(
    page.getByText('Thanks for contacting us, we will get back to you shortly.')
  ).toBeVisible();
});
