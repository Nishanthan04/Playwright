import {test,chromium} from '@playwright/test';
test('3. Verify button color in newly opened browser tab',async()=>{
    const browser=await chromium.launch({headless:false})
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto('https://www.globalsqa.com/demo-   site/frames-and-windows/')
    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        page.click("(//a[text()='Click Here'])[1]")
 
    ])
    const colorbtn=await newPage.locator("(//a[text()='Click Here'])[1]")
    const color_of_button=await colorbtn.evaluate((element) =>
    window.getComputedStyle(element).backgroundColor)
    console.log("color of the Click me button color: ",color_of_button)
    await colorbtn.hover()
    const color_of_button_hover=await colorbtn.evaluate((element) =>
    window.getComputedStyle(element).backgroundColor)
    console.log("Color of the click me button after hover : ",color_of_button_hover);
    await browser.close()
})
 