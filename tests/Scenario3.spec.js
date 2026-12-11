const { test, expect } = require('@playwright/test');


test('Test Scenario 2: Drag & Drop Slider to 95', async ({ page }) => {
  // 1. Open the Selenium Playground page and click "Drag & Drop Sliders"
  await page.goto('https://www.testmuai.com/selenium-playground/', {
    waitUntil: 'domcontentloaded',
  });
  await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();

  // 2. Locate the "Default value 15" slider (#slider3) and its output value (#rangeSuccess)
  const sliderContainer = page.locator('#slider3');
  const slider = sliderContainer.locator('input[type="range"]');
  const outputValue = sliderContainer.locator('#rangeSuccess');

  await expect(outputValue).toHaveText('15');

  // Calculate target X coordinate for value 95 (slider range is 1 to 100)
  const box = await slider.boundingBox();
  const targetPercentage = (95 - 1) / (100 - 1);
  const startX = box.x + box.width * ((15 - 1) / (100 - 1));
  const targetX = box.x + box.width * targetPercentage;
  const centerY = box.y + box.height / 2;

  // Perform mouse drag on the slider bar
  await page.mouse.move(startX, centerY);
  await page.mouse.down();
  await page.mouse.move(targetX, centerY, { steps: 10 });
  await page.mouse.up();

  // Fine-tune with arrow keys in case browser pixel rounding lands 1 value off
  let currentVal = Number(await outputValue.textContent());
  while (currentVal !== 95) {
    await slider.press(currentVal < 95 ? 'ArrowRight' : 'ArrowLeft');
    currentVal = Number(await outputValue.textContent());
  }

  // Validate that the range value displays 95
  await expect(outputValue).toHaveText('95');
});