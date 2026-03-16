const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });

  const pages = [
    'http://localhost:8000/index.html',
    'http://localhost:8000/team.html',
    'http://localhost:8000/faq.html',
    'http://localhost:8000/services.html',
    'http://localhost:8000/real-estate.html',
    'http://localhost:8000/sachwerte.html',
    'http://localhost:8000/anlagestrategien.html',
    'http://localhost:8000/kontakt.html',
    'http://localhost:8000/datenschutz.html',
    'http://localhost:8000/impressum.html',
  ];

  const report = {};

  for (const url of pages) {
    const pageName = url.split('/').pop();
    console.log(`\n${'='.repeat(70)}`);
    console.log(`TESTING: ${pageName}`);
    console.log('='.repeat(70));

    const results = {
      pageLoad: { status: null, consoleErrors: [] },
      textVisibility: [],
      keyElements: [],
      whatsappButton: null,
      navigation: [],
      images: [],
      responsive: {},
    };

    const page = await context.newPage();

    // Collect console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        results.pageLoad.consoleErrors.push(msg.text());
      }
    });

    // 1. Page Load
    try {
      const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
      results.pageLoad.status = response.status();
      console.log(`\n[1] PAGE LOAD: HTTP ${response.status()} ${response.status() === 200 ? 'PASS' : 'FAIL'}`);
    } catch (e) {
      results.pageLoad.status = 'ERROR';
      console.log(`\n[1] PAGE LOAD: FAIL - ${e.message}`);
      await page.close();
      report[pageName] = results;
      continue;
    }

    // Wait a moment for JS to execute
    await page.waitForTimeout(1000);

    if (results.pageLoad.consoleErrors.length > 0) {
      console.log(`    Console errors (${results.pageLoad.consoleErrors.length}):`);
      results.pageLoad.consoleErrors.forEach(e => console.log(`      - ${e.substring(0, 120)}`));
    } else {
      console.log(`    Console errors: None`);
    }

    // 2. Text Visibility Check
    console.log(`\n[2] TEXT VISIBILITY:`);
    const textIssues = await page.evaluate(() => {
      const issues = [];
      const textElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, a, li, td, th, label, button, .text-size-regular-2, .value-title, .faq-question, .faq-answer');

      for (const el of textElements) {
        const text = el.innerText?.trim();
        if (!text || text.length === 0) continue;
        // Skip hidden elements
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;

        const color = style.color;
        const bgColor = style.backgroundColor;

        // Parse rgb/rgba
        const parseColor = (c) => {
          const match = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
          if (match) return { r: parseInt(match[1]), g: parseInt(match[2]), b: parseInt(match[3]) };
          return null;
        };

        const textColor = parseColor(color);
        if (!textColor) continue;

        // Walk up the DOM to find a non-transparent background
        let bgEl = el;
        let bg = null;
        while (bgEl) {
          const bgStyle = window.getComputedStyle(bgEl);
          const bgC = parseColor(bgStyle.backgroundColor);
          if (bgC && !(bgC.r === 0 && bgC.g === 0 && bgC.b === 0 && bgStyle.backgroundColor.includes('rgba') && bgStyle.backgroundColor.includes(', 0)'))) {
            // Check it's not fully transparent
            const alphaMatch = bgStyle.backgroundColor.match(/rgba\(\d+,\s*\d+,\s*\d+,\s*([\d.]+)\)/);
            if (alphaMatch && parseFloat(alphaMatch[1]) === 0) {
              bgEl = bgEl.parentElement;
              continue;
            }
            bg = bgC;
            break;
          }
          bgEl = bgEl.parentElement;
        }

        if (!bg) {
          // Assume white background (default)
          bg = { r: 255, g: 255, b: 255 };
        }

        // Calculate relative luminance
        const luminance = (c) => {
          const srgb = [c.r / 255, c.g / 255, c.b / 255].map(v =>
            v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
          );
          return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
        };

        const l1 = luminance(textColor);
        const l2 = luminance(bg);
        const contrast = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

        if (contrast < 2.0) {
          issues.push({
            tag: el.tagName,
            text: text.substring(0, 60),
            color: color,
            bgColor: bg ? `rgb(${bg.r}, ${bg.g}, ${bg.b})` : 'unknown',
            contrast: contrast.toFixed(2),
          });
        }
      }
      return issues;
    });

    if (textIssues.length === 0) {
      console.log('    PASS - All text has sufficient contrast');
    } else {
      console.log(`    ISSUES FOUND (${textIssues.length}):`);
      textIssues.forEach(issue => {
        console.log(`      [WARN] <${issue.tag}> "${issue.text}" | color: ${issue.color} on bg: ${issue.bgColor} | contrast: ${issue.contrast}`);
      });
    }

    // 3. Key Elements
    console.log(`\n[3] KEY ELEMENTS:`);

    if (pageName === 'team.html') {
      const teamNames = ['Michael Hollenbach', 'Dr. Bernd Keppler', 'Andreas Kenkenberg', 'Christina Kurzer'];
      for (const name of teamNames) {
        const found = await page.evaluate((n) => document.body.innerText.includes(n), name);
        console.log(`    Team member "${name}": ${found ? 'PASS' : 'FAIL - NOT FOUND'}`);
      }
      const teamPhotos = await page.evaluate(() => {
        const imgs = document.querySelectorAll('img');
        let teamImgs = 0;
        for (const img of imgs) {
          if (img.src.includes('team') || img.closest('.team') || img.closest('[class*="team"]')) {
            teamImgs++;
          }
        }
        return teamImgs;
      });
      console.log(`    Team photos found: ${teamPhotos} ${teamPhotos >= 4 ? 'PASS' : 'FAIL - Expected 4'}`);
    }

    if (pageName === 'faq.html') {
      const faqCount = await page.evaluate(() => {
        const items = document.querySelectorAll('.faq-item, .faq-question, details, [class*="faq"] > div, [class*="accordion"] > div');
        return items.length;
      });
      console.log(`    FAQ items found: ${faqCount} ${faqCount >= 16 ? 'PASS' : faqCount > 0 ? `WARN - Expected 16, found ${faqCount}` : 'FAIL - None found'}`);

      // Test accordion click
      const accordionResult = await page.evaluate(async () => {
        const questions = document.querySelectorAll('.faq-question, details > summary, [class*="faq"] [class*="question"]');
        if (questions.length === 0) return { tested: false, msg: 'No clickable FAQ elements found' };

        const firstQ = questions[0];
        firstQ.click();
        await new Promise(r => setTimeout(r, 500));

        // Check if answer is visible
        const parent = firstQ.closest('.faq-item, details, [class*="faq"]');
        if (!parent) return { tested: true, visible: false, msg: 'Could not find parent container' };

        const answer = parent.querySelector('.faq-answer, [class*="answer"], p');
        if (!answer) return { tested: true, visible: false, msg: 'Could not find answer element' };

        const style = window.getComputedStyle(answer);
        const isVisible = style.display !== 'none' && style.visibility !== 'hidden' && parseFloat(style.opacity) > 0 && answer.offsetHeight > 0;

        return { tested: true, visible: isVisible, msg: isVisible ? 'Answer visible after click' : 'Answer NOT visible after click' };
      });
      console.log(`    Accordion test: ${accordionResult.msg} ${accordionResult.visible ? 'PASS' : 'WARN'}`);
    }

    if (pageName === 'services.html' || pageName === 'index.html') {
      const serviceCards = await page.evaluate(() => {
        const cards = document.querySelectorAll('.value-cell, .service-card, [class*="service"], [class*="value-cell"]');
        let goldBorders = 0;
        let svgIcons = 0;
        for (const card of cards) {
          const style = window.getComputedStyle(card);
          const borderTop = style.borderTopColor;
          if (borderTop && !borderTop.includes('0, 0, 0') && borderTop !== 'rgb(0, 0, 0)') goldBorders++;
          if (card.querySelector('svg') || card.querySelector('img[src*="svg"]')) svgIcons++;
        }
        return { total: cards.length, goldBorders, svgIcons };
      });
      if (pageName === 'services.html') {
        console.log(`    Service cards: ${serviceCards.total} ${serviceCards.total >= 5 ? 'PASS' : `WARN - Expected 5, found ${serviceCards.total}`}`);
        console.log(`    Gold border-top: ${serviceCards.goldBorders} cards`);
        console.log(`    SVG icons: ${serviceCards.svgIcons} cards`);
      }
      if (pageName === 'index.html') {
        console.log(`    Value/Service cells on index: ${serviceCards.total}`);
      }
    }

    if (pageName === 'real-estate.html') {
      const reCheck = await page.evaluate(() => {
        const sections = document.querySelectorAll('section, [class*="property"], [class*="real-estate"], [class*="immobilien"]');
        let darkBgSection = false;
        let headingWhite = false;
        for (const sec of sections) {
          const bg = window.getComputedStyle(sec).backgroundColor;
          const match = bg.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
          if (match) {
            const avg = (parseInt(match[1]) + parseInt(match[2]) + parseInt(match[3])) / 3;
            if (avg < 50) {
              darkBgSection = true;
              const heading = sec.querySelector('h1, h2, h3');
              if (heading) {
                const hColor = window.getComputedStyle(heading).color;
                const hMatch = hColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
                if (hMatch) {
                  const hAvg = (parseInt(hMatch[1]) + parseInt(hMatch[2]) + parseInt(hMatch[3])) / 3;
                  if (hAvg > 128) headingWhite = true;
                }
              }
            }
          }
        }
        return { darkBgSection, headingWhite };
      });
      console.log(`    Dark background section: ${reCheck.darkBgSection ? 'PASS' : 'WARN - Not found'}`);
      console.log(`    White heading on dark bg: ${reCheck.headingWhite ? 'PASS' : 'WARN - Not found'}`);
    }

    // 4. WhatsApp Button
    console.log(`\n[4] WHATSAPP BUTTON:`);
    const waButton = await page.evaluate(() => {
      const links = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"], [class*="whatsapp"], [id*="whatsapp"]');
      if (links.length === 0) return { found: false };

      // Find the floating one
      for (const link of links) {
        const style = window.getComputedStyle(link);
        const parentStyle = window.getComputedStyle(link.parentElement || link);
        if (style.position === 'fixed' || parentStyle.position === 'fixed') {
          const rect = link.getBoundingClientRect();
          return {
            found: true,
            fixed: true,
            bottom: window.innerHeight - rect.bottom,
            right: window.innerWidth - rect.right,
            href: link.href,
          };
        }
      }
      // Not fixed but exists
      const first = links[0];
      const style = window.getComputedStyle(first);
      return { found: true, fixed: false, position: style.position, href: first.href };
    });

    if (!waButton.found) {
      console.log('    FAIL - WhatsApp button NOT found');
    } else if (!waButton.fixed) {
      console.log(`    WARN - WhatsApp button found but NOT fixed positioned (position: ${waButton.position})`);
    } else {
      console.log(`    PASS - Fixed bottom-right (bottom: ${waButton.bottom?.toFixed(0)}px, right: ${waButton.right?.toFixed(0)}px)`);
    }

    // 5. Navigation
    console.log(`\n[5] NAVIGATION:`);
    const navLinks = await page.evaluate(() => {
      const links = document.querySelectorAll('nav a, .nav-link, [class*="nav"] a, header a');
      return Array.from(links).map(a => ({ text: a.innerText?.trim(), href: a.getAttribute('href') })).filter(l => l.text && l.text.length > 0);
    });
    if (navLinks.length === 0) {
      console.log('    WARN - No navigation links found');
    } else {
      console.log(`    Found ${navLinks.length} nav links:`);
      navLinks.forEach(l => console.log(`      "${l.text}" -> ${l.href}`));
    }

    // 6. Broken Images
    console.log(`\n[6] IMAGES:`);
    const imageResults = await page.evaluate(() => {
      const imgs = document.querySelectorAll('img');
      const broken = [];
      let total = 0;
      for (const img of imgs) {
        total++;
        if (img.naturalWidth === 0 && img.src && !img.src.startsWith('data:')) {
          broken.push({ src: img.src, alt: img.alt || '(no alt)' });
        }
      }
      return { total, broken };
    });
    console.log(`    Total images: ${imageResults.total}`);
    if (imageResults.broken.length === 0) {
      console.log('    Broken images: None - PASS');
    } else {
      console.log(`    BROKEN IMAGES (${imageResults.broken.length}):`);
      imageResults.broken.forEach(img => console.log(`      FAIL: ${img.src} (alt: ${img.alt})`));
    }

    // 7. Responsive Check
    console.log(`\n[7] RESPONSIVE:`);
    const viewports = [1440, 768, 375];
    for (const width of viewports) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(300);

      const overflow = await page.evaluate(() => {
        return {
          bodyScrollWidth: document.body.scrollWidth,
          windowInnerWidth: window.innerWidth,
          htmlScrollWidth: document.documentElement.scrollWidth,
          overflow: document.body.scrollWidth > window.innerWidth || document.documentElement.scrollWidth > window.innerWidth,
        };
      });

      const status = overflow.overflow ? 'FAIL - HORIZONTAL OVERFLOW' : 'PASS';
      console.log(`    ${width}px: ${status} (scrollWidth: ${Math.max(overflow.bodyScrollWidth, overflow.htmlScrollWidth)}, viewportWidth: ${overflow.windowInnerWidth})`);
    }

    // Reset viewport
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.close();
    report[pageName] = results;
  }

  // Summary
  console.log(`\n\n${'='.repeat(70)}`);
  console.log('QA CHECK COMPLETE');
  console.log('='.repeat(70));
  console.log(`Pages tested: ${pages.length}`);
  console.log(`Timestamp: ${new Date().toISOString()}`);

  await browser.close();
})();
