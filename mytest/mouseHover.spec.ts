import{test, Browser, expect, Page} from '@playwright/test';
import{chromium, firefox, webkit} from 'playwright';

test('login test', async () => {
  const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
  const page: Page = await browser.newPage(); 
    //await page.goto('https://www.spicejet.com/');
    await page.goto('https://www.bigbasket.com//'); 
    await page.getByText('Shop by Category').first().click();
    await page.getByText('Beverages').first().hover();
    await page.getByText('Tea').first().hover();
    await page.getByText('Green Tea').first().click();
    //await page.getByText('Add-Ons').first().hover();
    //await page.getByText('Visa-Services').first().click();
    //await page.waitForTimeout(2000);
    await browser.close();

});