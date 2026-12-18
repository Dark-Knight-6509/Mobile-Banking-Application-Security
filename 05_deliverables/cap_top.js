const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport:{width:1500,height:1500}, deviceScaleFactor:1.25 })).newPage();
  await p.goto('file:///D:/mobile-banking-security/03_tool_output/zap_report.html',{waitUntil:'networkidle'});
  await p.waitForTimeout(600);
  await p.screenshot({ path:'D:/mobile-banking-security/06_poc_screenshots/zap_report.png', fullPage:false, clip:{x:0,y:0,width:1500,height:1500} });
  console.log('zap top captured'); await b.close();
})();
