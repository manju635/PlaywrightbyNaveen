import{test, Browser, expect, Page} from '@playwright/test';
import{chromium, firefox, webkit} from 'playwright';

test('login test', async () => {
  const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
  const page: Page = await browser.newPage(); 
    await page.goto('https://www.magupdate.co.uk/reader-enquiry/PATI/263'); 

    const dropdown = 'select#Contact_CountryCode';
   // await page.selectOption(dropdown, {value: 'GB'});
   // await page.selectOption(dropdown, {label: 'Moldova'});
    await page.selectOption(dropdown, {index: 5});


// select#Contact_CountryCode > option
    const allCountryOptions= await page.$$(dropdown + ' > option');
    console.log('Total country options: ' + allCountryOptions.length);

    for (const e of allCountryOptions) {
      const text = await e.textContent();
      console.log('Option text: ' + text);
      if (text === 'Moldova') {
        await page.selectOption(dropdown, {label: text});
        break;
      }
    }

 await page.waitForTimeout(5000);
});
