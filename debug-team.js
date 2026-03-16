const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto('http://localhost:8000/team.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const debug = await page.evaluate(() => {
    const cards = document.querySelectorAll('.team-card');
    const results = [];
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const cardStyle = window.getComputedStyle(card);
      const cardRect = card.getBoundingClientRect();

      const img = card.querySelector('.team-photo');
      const imgRect = img ? img.getBoundingClientRect() : null;
      const imgStyle = img ? window.getComputedStyle(img) : null;

      const bodyDiv = card.querySelector('div[style*="background:#ffffff"]');
      const bodyRect = bodyDiv ? bodyDiv.getBoundingClientRect() : null;
      const bodyStyle = bodyDiv ? window.getComputedStyle(bodyDiv) : null;

      const nameDiv = bodyDiv ? bodyDiv.querySelector('div[style*="font-weight:600"]') : null;
      const nameRect = nameDiv ? nameDiv.getBoundingClientRect() : null;
      const nameStyle = nameDiv ? window.getComputedStyle(nameDiv) : null;

      results.push({
        index: i,
        name: nameDiv ? nameDiv.textContent : 'NOT FOUND',
        card: {
          overflow: cardStyle.overflow,
          height: cardRect.height,
          width: cardRect.width,
          top: cardRect.top,
          bottom: cardRect.bottom,
        },
        img: imgRect ? {
          height: imgRect.height,
          naturalHeight: img.naturalHeight,
          aspectRatio: imgStyle.aspectRatio,
        } : null,
        body: bodyRect ? {
          height: bodyRect.height,
          top: bodyRect.top,
          bottom: bodyRect.bottom,
          display: bodyStyle.display,
          visibility: bodyStyle.visibility,
          opacity: bodyStyle.opacity,
          overflow: bodyStyle.overflow,
          background: bodyStyle.backgroundColor,
        } : null,
        nameEl: nameRect ? {
          height: nameRect.height,
          top: nameRect.top,
          bottom: nameRect.bottom,
          color: nameStyle.color,
          display: nameStyle.display,
          visibility: nameStyle.visibility,
        } : null,
        // Check if name is below card bottom (clipped)
        clipped: nameRect && cardRect ? nameRect.bottom > cardRect.bottom : false,
        // Check all parent overflow:hidden
        overflowChain: (() => {
          const chain = [];
          let el = nameDiv;
          while (el) {
            const s = window.getComputedStyle(el);
            if (s.overflow === 'hidden') {
              const r = el.getBoundingClientRect();
              chain.push({
                tag: el.tagName,
                class: el.className,
                overflow: s.overflow,
                height: r.height,
                bottom: r.bottom,
              });
            }
            el = el.parentElement;
          }
          return chain;
        })(),
      });
    }
    return results;
  });

  for (const d of debug) {
    console.log(`\n=== Card ${d.index}: ${d.name} ===`);
    console.log(`  Card: overflow=${d.card.overflow}, h=${d.card.height.toFixed(0)}, bottom=${d.card.bottom.toFixed(0)}`);
    if (d.img) console.log(`  Img: h=${d.img.height.toFixed(0)}, aspect=${d.img.aspectRatio}`);
    if (d.body) console.log(`  Body: h=${d.body.height.toFixed(0)}, top=${d.body.top.toFixed(0)}, bottom=${d.body.bottom.toFixed(0)}, display=${d.body.display}, bg=${d.body.background}`);
    if (d.nameEl) console.log(`  Name: h=${d.nameEl.height.toFixed(0)}, top=${d.nameEl.top.toFixed(0)}, color=${d.nameEl.color}, display=${d.nameEl.display}`);
    console.log(`  Clipped: ${d.clipped}`);
    if (d.overflowChain.length > 0) {
      console.log(`  Overflow:hidden parents:`);
      for (const p of d.overflowChain) {
        console.log(`    ${p.tag}.${p.class} overflow=${p.overflow} h=${p.height.toFixed(0)} bottom=${p.bottom.toFixed(0)}`);
      }
    }
  }

  await page.screenshot({ path: 'screenshots/debug-team-375.png', fullPage: true });
  await browser.close();
})();
