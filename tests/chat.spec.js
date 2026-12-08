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
test('demo is explicit and works without external presentation services', async ({ page, baseURL }) => {
  await page.route('https://**/*', route => new URL(route.request().url()).origin === new URL(baseURL).origin && new URL(route.request().url()).pathname !== '/.netlify/scripts/cdp' ? route.continue() : route.abort());
  await page.goto('/');
  await expect(page.getByText('Local chat demo', { exact: false })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Call', exact: true })).toBeDisabled();
  await page.getByRole('button', { name: 'Tell me a joke' }).click();
  const input = page.getByRole('textbox', { name: 'Message' });
  await expect(input).toHaveValue('Tell me a joke');
  await page.getByRole('button', { name: 'Play a game' }).click();
  await expect(input).toHaveValue('Tell me a joke');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('.response-message-container')).toContainText('scripted conversation');
});
for (const width of [320, 768, 1280]) {
  test(`composer and long messages fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 650 });
    await page.goto('/');
    const input = page.getByRole('textbox', { name: 'Message' });
    await input.fill('x'.repeat(4000));
    await input.press('Enter');
    await expect(page.getByRole('button', { name: 'Send message' })).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await input.evaluate(el => el.getBoundingClientRect().width)).toBeGreaterThan(100);
    await expect(page.locator('#chat-output')).toBeInViewport();
    if (width === 320) await page.screenshot({ path: '/tmp/chat-mobile.png' });
  });
}
