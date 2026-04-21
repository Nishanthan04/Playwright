import {test,chromium} from '@playwright/test';
test('4. Searching Hotels in EaseMyTrip app and   print first available hotel AMENITIES',async()=>{
    const browser = await chromium.launch({headless:false})
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto('https://www.easemytrip.com/')
     await page.click('//span[text()="Hotels"]')
    await page.click('[class="hp_city"]')
    await page.locator('[id="txtCity"]').type('Pune',{delay:100})
    await page.click('[id="autohotelCTPNQcity0"]')
   await page.click('[id="txtcid"]')
     await page.click('//div[@class="ui-datepicker-group ui-datepicker-group-first"]/table/tbody/tr/td/a[text()="1"]')
    await page.click('//div[@class="ui-datepicker-group ui-datepicker-group-first"]/table/tbody/tr/td/a[text()="2"]')
    await page.click('[id="exithotelroom"]')
     await page.click('[id="btnSearch"]')
     await page.waitForTimeout(3000)
    const First_Hotel_link=page.locator('//result-tupple/div/div/div/div/div/div/div/div/span/a').nth(0) ////span/a[contains(@href, "hotel")]
    const First_Hotel=await First_Hotel_link.textContent()
     console.log('First Hotel that appeared :',First_Hotel)
    const [newPage]= await Promise.all([
        context.waitForEvent('page'),
         First_Hotel_link.click()
     ])
     await newPage.click("//a[text()='Amenities']")
     const AmenitiesLocator = newPage.locator("//div[text()='Amenities']/../div/div/div/ul/li");
     const count = await AmenitiesLocator.count();
 
   console.log('Amenities are:')
   for (let i = 0; i < count; i++) {
       const itemHTML = await AmenitiesLocator.nth(i).textContent();
        console.log(`${i+1}: ${itemHTML}`);
   }
    await page.waitForTimeout(2000)
    await browser.close()
});
 