const { chromium } = require('playwright-core');
async function main() {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = browser.contexts()[0];
  const page = context.pages()[0];
  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
  await page.goto('http://localhost:3000/admin');
  await page.waitForLoadState('networkidle');
  await page.fill('input[type="password"]', 'ICELAND2006');
  await page.click('button:has-text("Unlock Access")');
  await page.waitForTimeout(2000);
  await browser.close();
}
main().catch(console.error);
