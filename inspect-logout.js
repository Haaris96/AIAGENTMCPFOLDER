const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await page.getByPlaceholder('email@example.com').fill('anshika@gmail.com');
  await page.getByPlaceholder('enter your passsword').fill('Iamking@000');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('**/dashboard/dash');
  await page.waitForTimeout(2000);
  const items = await page.evaluate(() => {
    const els = [...document.querySelectorAll('button, a, li, span')];
    return els
      .map(e => ({ tag: e.tagName, text: e.textContent.trim().substring(0, 60), cls: e.className.substring(0, 80) }))
      .filter(e => e.text.length > 0);
  });
  console.log(JSON.stringify(items, null, 2));
  await browser.close();
})();
