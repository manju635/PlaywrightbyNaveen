import {test, Browser, BrowserContext, expect, Page}  from "playwright/test";
import {chromium, firefox, webkit} from 'playwright';

test('login test', async () => {
  const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
  
  //browsercontext_1
  const browserContext1: BrowserContext = await browser.newContext();
  const page1: Page = await browserContext1.newPage();
  
  //browsercontext_2
  const browserContext2: BrowserContext = await browser.newContext();
  const page2: Page = await browserContext2.newPage();

 
//Broser1

    await page1.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');  

    await page1.locator('#input-email').fill('manju.tyagi@gmail.com');
    await page1.locator('#input-password').fill('Manju@2020');
    await page1.locator('input[type="submit"]').click();

    //Broser2

    await page2.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');

    await page2.locator('#input-email').fill('manju1.tyagi@gmail.com');
    await page2.locator('#input-password').fill('Manju@2021');
    await page2.locator('input[type="submit"]').click();




    const pageTitle = await page1.title();
    console.log(pageTitle);

    await page1.screenshot({ path: 'homepage.png' });

    expect(pageTitle).toBe('My Account');

    // 
    await browserContext1.close();
    await browserContext2.close();
    await browser.close();      
   // await new Promise((()=>{})); //prevent your test from closing the browser after execution, it will keep the browser open until you manually close it.
});