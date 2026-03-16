const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });

  // Test team at 375px
  const page375 = await browser.newPage({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 });
  await page375.goto('http://localhost:8000/team.html', { waitUntil: 'networkidle' });
  await page375.waitForTimeout(500);

  const team375 = await page375.evaluate(() => {
    const cards = document.querySelectorAll('.team-card');
    return Array.from(cards).map((card, i) => {
      const img = card.querySelector('.team-photo');
      const body = card.querySelector('div[style*="background:#ffffff"]');
      const name = body?.querySelector('div[style*="font-weight:600"]');
      const cardRect = card.getBoundingClientRect();
      const imgRect = img.getBoundingClientRect();
      const bodyRect = body?.getBoundingClientRect();
      return {
        name: name?.textContent,
        cardH: cardRect.height.toFixed(0),
        imgH: imgRect.height.toFixed(0),
        bodyH: bodyRect?.height.toFixed(0),
        bodyInsideCard: bodyRect ? bodyRect.bottom <= cardRect.bottom + 2 : false,
      };
    });
  });

  console.log('=== Team @ 375px ===');
  for (const t of team375) {
    const ok = t.bodyInsideCard ? '✅' : '❌';
    console.log(`  ${ok} ${t.name}: card=${t.cardH}px, img=${t.imgH}px, body=${t.bodyH}px, inside=${t.bodyInsideCard}`);
  }
  await page375.screenshot({ path: 'screenshots/team-375-fixed.png', fullPage: true });

  // Test team at 768px
  const page768 = await browser.newPage({ viewport: { width: 768, height: 1024 }, deviceScaleFactor: 2 });
  await page768.goto('http://localhost:8000/team.html', { waitUntil: 'networkidle' });
  await page768.waitForTimeout(500);

  const team768 = await page768.evaluate(() => {
    const cards = document.querySelectorAll('.team-card');
    return Array.from(cards).map((card, i) => {
      const body = card.querySelector('div[style*="background:#ffffff"]');
      const name = body?.querySelector('div[style*="font-weight:600"]');
      const cardRect = card.getBoundingClientRect();
      return {
        name: name?.textContent,
        cardH: cardRect.height.toFixed(0),
        bodyInside: body ? body.getBoundingClientRect().bottom <= cardRect.bottom + 2 : false,
      };
    });
  });

  console.log('\n=== Team @ 768px ===');
  for (const t of team768) {
    const ok = t.bodyInside ? '✅' : '❌';
    console.log(`  ${ok} ${t.name}: card=${t.cardH}px, inside=${t.bodyInside}`);
  }
  await page768.screenshot({ path: 'screenshots/team-768-fixed.png', fullPage: true });

  // Test services at 768px
  const pageSvc = await browser.newPage({ viewport: { width: 768, height: 1024 }, deviceScaleFactor: 2 });
  await pageSvc.goto('http://localhost:8000/services.html', { waitUntil: 'networkidle' });
  await pageSvc.waitForTimeout(500);

  const svc768 = await pageSvc.evaluate(() => {
    const cards = document.querySelectorAll('.service-card');
    if (!cards.length) return [];
    return Array.from(cards).map((card, i) => {
      const rect = card.getBoundingClientRect();
      return { index: i, width: rect.width.toFixed(0), left: rect.left.toFixed(0) };
    });
  });

  console.log('\n=== Services @ 768px ===');
  const rows = {};
  for (const c of svc768) {
    const rowTop = Math.round(parseFloat(c.left) / 100) * 100;
    console.log(`  Card ${c.index}: width=${c.width}px`);
  }
  await pageSvc.screenshot({ path: 'screenshots/services-768-check.png', fullPage: true });

  await browser.close();
})();
