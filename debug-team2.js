const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto('http://localhost:8000/team.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const debug = await page.evaluate(() => {
    const card = document.querySelector('.team-card');
    const img = card.querySelector('.team-photo');
    const bodyDiv = card.querySelector('div[style*="background:#ffffff"]');

    const cardStyle = window.getComputedStyle(card);
    const imgStyle = window.getComputedStyle(img);

    // Get all CSS rules matching .team-card
    const cardRules = [];
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.selectorText && rule.selectorText.includes('team-card')) {
            cardRules.push({
              selector: rule.selectorText,
              text: rule.cssText.substring(0, 200),
            });
          }
          if (rule.selectorText && rule.selectorText.includes('team-photo')) {
            cardRules.push({
              selector: rule.selectorText,
              text: rule.cssText.substring(0, 200),
            });
          }
        }
      } catch(e) {}
    }

    return {
      card: {
        display: cardStyle.display,
        position: cardStyle.position,
        height: cardStyle.height,
        maxHeight: cardStyle.maxHeight,
        overflow: cardStyle.overflow,
        overflowX: cardStyle.overflowX,
        overflowY: cardStyle.overflowY,
        flexDirection: cardStyle.flexDirection,
        gridTemplateRows: cardStyle.gridTemplateRows,
      },
      img: {
        display: imgStyle.display,
        position: imgStyle.position,
        width: imgStyle.width,
        height: imgStyle.height,
        aspectRatio: imgStyle.aspectRatio,
        objectFit: imgStyle.objectFit,
        computedH: img.getBoundingClientRect().height,
        computedW: img.getBoundingClientRect().width,
      },
      body: bodyDiv ? {
        position: window.getComputedStyle(bodyDiv).position,
        display: window.getComputedStyle(bodyDiv).display,
      } : null,
      cssRules: cardRules,
      // Check parent elements
      gridParent: {
        display: window.getComputedStyle(card.parentElement).display,
        gridAutoRows: window.getComputedStyle(card.parentElement).gridAutoRows,
        gridTemplateRows: window.getComputedStyle(card.parentElement).gridTemplateRows,
        alignItems: window.getComputedStyle(card.parentElement).alignItems,
      },
    };
  });

  console.log(JSON.stringify(debug, null, 2));
  await browser.close();
})();
