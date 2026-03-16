const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto('http://localhost:8000/team.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  const debug = await page.evaluate(() => {
    const img = document.querySelector('.team-photo');
    const s = window.getComputedStyle(img);

    // Check ALL height-related properties
    return {
      width: s.width,
      height: s.height,
      minHeight: s.minHeight,
      maxHeight: s.maxHeight,
      aspectRatio: s.aspectRatio,
      objectFit: s.objectFit,
      display: s.display,
      position: s.position,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      computedRect: {
        w: img.getBoundingClientRect().width,
        h: img.getBoundingClientRect().height,
      },
      // Check all matching CSS rules for img and .team-photo
      allImgRules: (() => {
        const rules = [];
        for (const sheet of document.styleSheets) {
          try {
            for (const rule of sheet.cssRules) {
              if (rule.selectorText && (
                rule.selectorText === 'img' ||
                rule.selectorText === '.team-photo' ||
                rule.selectorText.includes('img')
              )) {
                rules.push({ sel: rule.selectorText, css: rule.cssText.substring(0, 300) });
              }
              // Check media queries
              if (rule.cssRules) {
                for (const inner of rule.cssRules) {
                  if (inner.selectorText && (
                    inner.selectorText === 'img' ||
                    inner.selectorText === '.team-photo' ||
                    inner.selectorText.includes('.team-photo')
                  )) {
                    rules.push({ sel: inner.selectorText, media: rule.conditionText, css: inner.cssText.substring(0, 300) });
                  }
                }
              }
            }
          } catch(e) {}
        }
        return rules;
      })(),
    };
  });

  console.log(JSON.stringify(debug, null, 2));
  await browser.close();
})();
