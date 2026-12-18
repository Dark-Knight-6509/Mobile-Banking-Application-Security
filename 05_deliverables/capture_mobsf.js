const { chromium } = require('playwright');
// Local-only screenshot helper for a self-hosted MobSF instance on 127.0.0.1.
// Configure via env vars so no paths or credentials are committed:
//   MOBSF_SHOTS  output dir   MOBSF_BASE  MobSF URL   MOBSF_HASH  scan hash
//   MOBSF_USER / MOBSF_PASS   your local MobSF login
const SHOTS = process.env.MOBSF_SHOTS || '../06_poc_screenshots';
const BASE = process.env.MOBSF_BASE || 'http://127.0.0.1:8000';
const HASH = process.env.MOBSF_HASH || '';
const USER = process.env.MOBSF_USER || 'mobsf';
const PASS = process.env.MOBSF_PASS || '';
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1.25 });
  const page = await ctx.newPage();

  await page.goto(BASE + '/login/', { waitUntil: 'networkidle' });
  await page.fill('input[name="username"]', USER);
  await page.fill('input[name="password"]', PASS);
  await page.press('input[name="password"]', 'Enter');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);
  console.log('after login URL:', page.url());
  if (/login/i.test(page.url())) { console.log('LOGIN FAILED'); await browser.close(); process.exit(2); }

  await page.goto(BASE + '/recent_scans/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: SHOTS + '/mobsf_01_recent_scans.png' });
  // find the report link for our hash
  const hrefs = await page.$$eval('a', as => as.map(a => a.getAttribute('href')).filter(Boolean));
  const rl = hrefs.find(h => h.includes(HASH)) || hrefs.find(h => /static_analyzer|ScanType|scorecard/i.test(h));
  console.log('candidate report links:', hrefs.filter(h=>/static|analyzer|scorecard|'+HASH+'/i.test(h)).slice(0,8));
  console.log('chosen link:', rl);

  if (rl) { await page.goto(rl.startsWith('http') ? rl : BASE + rl, { waitUntil: 'networkidle' }); }
  await page.waitForTimeout(2000);
  console.log('report url:', page.url(), '| title:', await page.title());
  await page.screenshot({ path: SHOTS + '/mobsf_02_report_top.png' });
  await page.screenshot({ path: SHOTS + '/mobsf_03_report_full.png', fullPage: true });

  // also capture the scorecard / security analysis page if present
  const scHref = hrefs.find(h => /scorecard/i.test(h));
  if (scHref) { await page.goto(scHref.startsWith('http')?scHref:BASE+scHref, {waitUntil:'networkidle'}); await page.waitForTimeout(1200); await page.screenshot({path:SHOTS+'/mobsf_04_scorecard.png', fullPage:true}); console.log('scorecard captured'); }
  console.log('DONE');
  await browser.close();
})().catch(e => { console.error('ERR', e); process.exit(1); });
