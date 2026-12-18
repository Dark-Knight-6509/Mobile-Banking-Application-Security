const { chromium } = require('playwright');
(async () => {
  const [src, out, w, h] = [process.argv[2], process.argv[3], +(process.argv[4]||1400), +(process.argv[5]||1000)];
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:1.3 })).newPage();
  await page.goto('file:///' + src.replace(/\\/g,'/'), { waitUntil:'networkidle' }).catch(()=>{});
  await page.waitForTimeout(800);
  await page.screenshot({ path: out, fullPage:true });
  console.log('captured', out);
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
