import{test, Browser, expect, Page} from '@playwright/test';
import{chromium, firefox, webkit} from 'playwright';

test('login test', async () => {
  const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
  const page: Page = await browser.newPage(); 
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login'); 
});
