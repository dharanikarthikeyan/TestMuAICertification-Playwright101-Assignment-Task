import { test, expect } from '@playwright/test';

test('Test Scenario 1: verify entered message', async ({ page }) => {
  await page.goto('https://www.testmuai.com/selenium-playground/', {
    waitUntil: 'domcontentloaded',
  });

  const simpleFormDemo = page.getByRole('link', { name: 'Simple Form Demo' });
  await expect(simpleFormDemo).toBeEnabled();
  await simpleFormDemo.click();

  await expect(page).toHaveURL(
    'https://www.testmuai.com/selenium-playground/simple-form-demo/',
  );

  const messageValue = 'Welcome to TestMu AI';
  const messageInput = page.locator('//input[@id="user-message"]');
  
  await messageInput.fill(messageValue);
  await expect(messageInput).toHaveValue(messageValue);

  await page.getByRole('button', { name: 'Get Checked Value' }).click();

  const displayedMessage = page.locator('#message');
  await expect(displayedMessage).toBeVisible();
  await expect(displayedMessage).toHaveText(messageValue);
});
