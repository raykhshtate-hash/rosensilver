const { chromium } = require('playwright');

const pages = [
  'index', 'services', 'real-estate', 'team', 'faq',
  'anlagestrategien', 'sachwerte', 'kontakt', 'datenschutz', 'impressum'
];

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  for (const name of pages) {
    console.log(`\n=== ${name}.html @ 375px ===`);
    await page.goto(`http://localhost:8000/${name}.html`, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(500);

    const check = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      // Check address
      const bodyHTML = document.body.innerHTML;
      const hasOldAddr = bodyHTML.includes('Engelhardstrasse') || bodyHTML.includes('63450') || bodyHTML.includes('663450');
      const hasNewAddr = bodyHTML.includes('Lämmerspieler Straße 12');
      const hasMapsLink = bodyHTML.includes('maps.google.com');
      const hasRoutePlanen = bodyHTML.includes('Route planen');
      return { overflow, hasOldAddr, hasNewAddr, hasMapsLink, hasRoutePlanen };
    });

    if (check.overflow > 0) console.log(`  ❌ Horizontal overflow: ${check.overflow}px`);
    else console.log(`  ✅ No horizontal overflow`);

    if (check.hasOldAddr) console.log(`  ❌ Old address still present!`);
    if (check.hasNewAddr) console.log(`  ✅ New address present`);
    else console.log(`  ❌ New address NOT found`);

    if (check.hasMapsLink && check.hasRoutePlanen) console.log(`  ✅ Maps link present`);
    else console.log(`  ❌ Maps link missing`);

    await page.screenshot({ path: `screenshots/${name}-375-final.png`, fullPage: true });
  }

  await browser.close();
  console.log('\n✅ All screenshots saved to screenshots/');
})();
