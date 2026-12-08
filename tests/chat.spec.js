const { test, expect } = require('@playwright/test');
test('keyboard sending trims input, renders text safely and ignores blank messages', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('textbox', { name: 'Message' });
  await input.fill('  <img src=x onerror=alert(1)>  ');
  await input.press('Enter');
  await expect(page.locator('.user-message-container')).toHaveCount(1);
  await expect(page.locator('.user-message-container')).toHaveText('<img src=x onerror=alert(1)>');
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('');
  await input.fill('   ');
  await input.press('Enter');
  await expect(page.locator('.user-message-container')).toHaveCount(1);
  await expect(page.locator('.response-message-container')).toHaveCount(1);
});
