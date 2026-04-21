import {test,chromium} from '@playwright/test';
test('testcase1',async()=>{
    const browser = await chromium.launch({headless:false});
    const page = await browser.newPage();
    await page.goto("https://www.globalsqa.com/demo-   site/frames-and-windows/#iFrame");
    await page.click("//a[@class='no_border']")
    await page.waitForLoadState('domcontentloaded')    
    const book = await page.locator(".wp-block-list li").allInnerTexts();
    await page.waitForTimeout(2000);
    book.forEach((items)=>{
        console.log(items);
    });
    await page.goBack();
})