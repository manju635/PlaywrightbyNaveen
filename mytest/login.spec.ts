import{test, Browser, expect, Page} from '@playwright/test';
import{chromium, firefox, webkit} from 'playwright';

test('login test', async () => {
  const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
  const page: Page = await browser.newPage(); 
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');  


    await page.locator('#input-email').fill('manju.tyagi@gmail.com');
    await page.locator('#input-password').fill('Manju@2020');
    await page.locator('input[type="submit"]').click();


    const pageTitle = await page.title();
    console.log(pageTitle);

    await page.screenshot({ path: 'homepage.png' });

    expect(pageTitle).toBe('My Account');

    await browser.close();      
    
});