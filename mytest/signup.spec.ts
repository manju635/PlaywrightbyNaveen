import {test, expect, Browser, Page} from '@playwright/test';

import {chromium, firefox, webkit} from 'playwright';

test ('signup test', async () => {
  const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
  const page: Page = await browser.newPage(); 
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    await page.locator('a:text("Continue")').click();




    await page.locator('#input-firstname').fill('Manju2');
    await page.locator('#input-lastname').fill('Tyagi');
    await page.locator('#input-email').fill('manju2.tyagi@gmail.com');   


    await page.locator('#input-telephone').fill('9876543210');
    await page.locator('#input-password').fill('Manju@2022');
    await page.locator('#input-confirm').fill('Manju@2022');        



    await page.locator('input[name="agree"]').check();
    await page.locator('input[type="submit"]').click();         



    const pageTitle = await page.title();
    console.log(pageTitle); 



    await page.screenshot({ path: 'signup.png' });

    expect(pageTitle).toBe('Your Account Has Been Created!');   

 
    await browser.close();

    
})