import{test, Browser, expect, Page} from '@playwright/test';
import{chromium, firefox, webkit} from 'playwright';

test('login test', async () => {
  const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
  const page: Page = await browser.newPage(); 
    //await page.goto('https://www.spicejet.com/');
    await page.goto('https://demo.giru99.com/'); 
    await page.getByText('Double-click on me').dblclick();
  await page.getByText('Right click on me').click({button: 'right'});
  await page.getByText('Click on me').click({button: 'left'});
  await page.getByText('Click on me').click({button: 'middle'});
  await page.getByText('Click on me').click({button: 'left', clickCount: 2});
  //Shift + click

    await page.getByText('Click on me').click({ modifiers: ['Shift']});


});