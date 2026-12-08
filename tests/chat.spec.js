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
test('image validation preserves draft and allows recovery', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Message' }).fill('Keep my draft');
  const file = page.locator('#image-input');
  await file.setInputFiles({ name: 'bad.png', mimeType: 'image/png', buffer: Buffer.from('invalid') });
  await expect(page.getByRole('status')).toContainText('could not be opened');
  await file.setInputFiles({ name: 'large.png', mimeType: 'image/png', buffer: Buffer.alloc(5 * 1024 * 1024 + 1) });
  await expect(page.getByRole('status')).toContainText('up to 5 MB');
  await file.setInputFiles('assets/user.png');
  await expect(page.locator('.user-message-container img')).toHaveCount(1);
  await expect(page.getByRole('status')).toContainText('Nothing was uploaded');
  await expect(page.getByRole('textbox', { name: 'Message' })).toHaveValue('Keep my draft');
  expect(await page.locator('.user-message-container img').evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
});
