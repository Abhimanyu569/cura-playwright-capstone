export async function captureScreenshotOnFailure(page, testInfo) {
  if (testInfo.status !== testInfo.expectedStatus) {
    const fileName = testInfo.title.replace(/[^a-zA-Z0-9]+/g, '_');
    const path = `screenshots/${fileName}.png`;
    await page.screenshot({ path, fullPage: true });
    await testInfo.attach('failure-screenshot', { path, contentType: 'image/png' });
  }
}