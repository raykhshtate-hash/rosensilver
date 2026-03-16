const { chromium } = require('playwright');

const pages = [
  { name: 'index', url: 'http://localhost:8000/index.html' },
  { name: 'services', url: 'http://localhost:8000/services.html' },
  { name: 'real-estate', url: 'http://localhost:8000/real-estate.html' },
  { name: 'team', url: 'http://localhost:8000/team.html' },
  { name: 'faq', url: 'http://localhost:8000/faq.html' },
  { name: 'anlagestrategien', url: 'http://localhost:8000/anlagestrategien.html' },
  { name: 'sachwerte', url: 'http://localhost:8000/sachwerte.html' },
  { name: 'kontakt', url: 'http://localhost:8000/kontakt.html' },
];

const viewports = [
  { name: '375', width: 375, height: 812 },
  { name: '768', width: 768, height: 1024 },
];

(async () => {
  const browser = await chromium.launch({ headless: false });
  const results = [];

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    for (const pg of pages) {
      console.log(`\n=== ${pg.name} @ ${vp.name}px ===`);
      try {
        await page.goto(pg.url, { waitUntil: 'networkidle', timeout: 15000 });
      } catch (e) {
        console.log(`  SKIP: ${e.message}`);
        results.push({ page: pg.name, viewport: vp.name, status: 'SKIP', issues: [e.message] });
        continue;
      }
      await page.waitForTimeout(500);

      // Full-page screenshot
      const ssPath = `screenshots/${pg.name}-${vp.name}.png`;
      await page.screenshot({ path: ssPath, fullPage: true });
      console.log(`  Screenshot: ${ssPath}`);

      const issues = [];

      // 1. Check horizontal overflow
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth
          ? document.documentElement.scrollWidth - document.documentElement.clientWidth
          : 0;
      });
      if (overflow > 0) {
        issues.push(`Horizontal overflow: ${overflow}px`);
        console.log(`  ❌ Horizontal overflow: ${overflow}px`);
      }

      // 2. Check nav: burger menu visible, nav links hidden
      const navCheck = await page.evaluate(() => {
        const burger = document.querySelector('.menu-button, .w-nav-button, [data-nav-menu-open]');
        const navMenu = document.querySelector('.nav-menu, .w-nav-menu');
        const result = { burgerExists: !!burger, menuVisible: false };
        if (burger) {
          const style = window.getComputedStyle(burger);
          result.burgerVisible = style.display !== 'none' && style.visibility !== 'hidden';
        }
        if (navMenu) {
          const style = window.getComputedStyle(navMenu);
          result.menuVisible = style.display !== 'none' && style.visibility !== 'hidden' && style.height !== '0px';
        }
        return result;
      });
      if (vp.width <= 767) {
        if (!navCheck.burgerExists || !navCheck.burgerVisible) {
          issues.push('Burger menu not visible at mobile width');
          console.log('  ⚠️ Burger menu not visible');
        }
        if (navCheck.menuVisible) {
          issues.push('Nav menu expanded (should be collapsed on mobile)');
          console.log('  ❌ Nav menu expanded on mobile');
        }
      }

      // 3. Check text visibility - find elements with color matching background
      const invisibleText = await page.evaluate(() => {
        const invisible = [];
        const elems = document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,a,li,div');
        for (const el of elems) {
          const text = el.textContent?.trim();
          if (!text || text.length > 200) continue;
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          // Check if element is clipped
          let parent = el.parentElement;
          let clipped = false;
          while (parent) {
            const ps = window.getComputedStyle(parent);
            if (ps.overflow === 'hidden') {
              const pr = parent.getBoundingClientRect();
              if (rect.bottom > pr.bottom + 2 || rect.right > pr.right + 2) {
                clipped = true;
                break;
              }
            }
            parent = parent.parentElement;
          }
          if (clipped) {
            invisible.push({ text: text.substring(0, 60), reason: 'clipped by overflow:hidden' });
          }
        }
        return invisible.slice(0, 5);
      });
      if (invisibleText.length > 0) {
        for (const item of invisibleText) {
          issues.push(`Clipped text: "${item.text}" (${item.reason})`);
          console.log(`  ❌ Clipped: "${item.text}"`);
        }
      }

      // 4. Check cards layout at 375px (should be 1 per row)
      if (vp.width === 375) {
        const cardCheck = await page.evaluate(() => {
          const results = [];
          const selectors = [
            { name: 'team-grid', sel: '.team-grid' },
            { name: 'services-grid', sel: '.services-grid' },
            { name: 'properties-grid', sel: '.properties-grid' },
          ];
          for (const s of selectors) {
            const grid = document.querySelector(s.sel);
            if (!grid) continue;
            const children = Array.from(grid.children);
            if (children.length < 2) continue;
            const firstRect = children[0].getBoundingClientRect();
            const secondRect = children[1].getBoundingClientRect();
            const sameRow = Math.abs(firstRect.top - secondRect.top) < 10;
            if (sameRow) {
              results.push({ grid: s.name, issue: 'Cards side-by-side (should be stacked)' });
            }
          }
          return results;
        });
        for (const c of cardCheck) {
          issues.push(`${c.grid}: ${c.issue}`);
          console.log(`  ❌ ${c.grid}: ${c.issue}`);
        }
      }

      // 5. WhatsApp button check
      const waCheck = await page.evaluate(() => {
        const wa = document.querySelector('.whatsapp-float');
        if (!wa) return { exists: false };
        const style = window.getComputedStyle(wa);
        const rect = wa.getBoundingClientRect();
        return {
          exists: true,
          right: parseFloat(style.right),
          bottom: parseFloat(style.bottom),
          width: rect.width,
          height: rect.height,
          overflowsRight: rect.right > window.innerWidth,
        };
      });
      if (waCheck.exists && waCheck.overflowsRight) {
        issues.push('WhatsApp button overflows viewport');
        console.log('  ❌ WhatsApp button overflows');
      }

      // 6. Images overflow check
      const imgOverflow = await page.evaluate((vpWidth) => {
        const imgs = document.querySelectorAll('img');
        const overflowing = [];
        for (const img of imgs) {
          const rect = img.getBoundingClientRect();
          if (rect.width > vpWidth + 5) {
            overflowing.push({ src: img.src.split('/').pop(), width: Math.round(rect.width) });
          }
        }
        return overflowing.slice(0, 3);
      }, vp.width);
      for (const img of imgOverflow) {
        issues.push(`Image overflows: ${img.src} (${img.width}px > ${vp.width}px)`);
        console.log(`  ❌ Image overflow: ${img.src} (${img.width}px)`);
      }

      // 7. FAQ accordion test (only on faq page)
      if (pg.name === 'faq') {
        const faqTest = await page.evaluate(() => {
          const firstQ = document.querySelector('.faq-question');
          if (!firstQ) return { exists: false };
          const firstA = firstQ.closest('.faq-item')?.querySelector('.faq-answer');
          if (!firstA) return { exists: true, answerExists: false };
          const beforeH = firstA.scrollHeight;
          firstQ.click();
          return { exists: true, answerExists: true, hasContent: beforeH > 0 };
        });
        await page.waitForTimeout(400);
        if (faqTest.exists) {
          const afterClick = await page.evaluate(() => {
            const firstA = document.querySelector('.faq-answer');
            if (!firstA) return { maxHeight: '0' };
            return { maxHeight: window.getComputedStyle(firstA).maxHeight };
          });
          if (afterClick.maxHeight === '0' || afterClick.maxHeight === '0px') {
            issues.push('FAQ accordion not opening on click');
            console.log('  ❌ FAQ accordion not opening');
          } else {
            console.log('  ✅ FAQ accordion works');
          }
          // Take screenshot with FAQ open
          await page.screenshot({ path: `screenshots/${pg.name}-${vp.name}-faq-open.png`, fullPage: true });
        }
      }

      // 8. Service card gold border check
      if (pg.name === 'services') {
        const borderCheck = await page.evaluate(() => {
          const cards = document.querySelectorAll('.service-card');
          const results = [];
          for (let i = 0; i < cards.length; i++) {
            const style = window.getComputedStyle(cards[i]);
            results.push({
              index: i,
              borderTop: style.borderTopWidth + ' ' + style.borderTopStyle + ' ' + style.borderTopColor,
            });
          }
          return results;
        });
        const noGold = borderCheck.filter(c => !c.borderTop.includes('3px') && !c.borderTop.includes('rgb(201, 169, 110)'));
        if (noGold.length > 0) {
          issues.push(`Gold border missing on ${noGold.length} service cards`);
          console.log(`  ❌ Gold border missing on ${noGold.length} cards`);
        }
      }

      // 9. Team names visibility check
      if (pg.name === 'team') {
        const teamCheck = await page.evaluate(() => {
          const names = [];
          // Check both div and p elements for team names
          const cards = document.querySelectorAll('.team-card');
          for (const card of cards) {
            const body = card.querySelector('.team-body') || card.querySelector('div[style*="background:#ffffff"]') || card;
            const nameEl = body.querySelector('.team-name') || body.querySelector('div[style*="font-weight:600"]');
            if (nameEl) {
              const rect = nameEl.getBoundingClientRect();
              const style = window.getComputedStyle(nameEl);
              names.push({
                text: nameEl.textContent.trim(),
                visible: rect.height > 0 && style.color !== 'rgba(0, 0, 0, 0)' && style.opacity !== '0',
                color: style.color,
                height: rect.height,
              });
            }
          }
          return names;
        });
        const invisible = teamCheck.filter(n => !n.visible);
        if (invisible.length > 0) {
          issues.push(`Team names invisible: ${invisible.map(n => n.text).join(', ')}`);
          console.log(`  ❌ Team names invisible: ${invisible.map(n => n.text).join(', ')}`);
        } else if (teamCheck.length > 0) {
          console.log(`  ✅ All ${teamCheck.length} team names visible`);
        }
      }

      if (issues.length === 0) {
        console.log('  ✅ No issues found');
      }
      results.push({ page: pg.name, viewport: vp.name, status: issues.length ? 'ISSUES' : 'OK', issues });
    }

    await context.close();
  }

  // Print summary report
  console.log('\n\n========================================');
  console.log('  MOBILE QA REPORT');
  console.log('========================================\n');

  for (const vp of viewports) {
    console.log(`📱 Viewport: ${vp.name}px`);
    console.log('─'.repeat(40));
    const vpResults = results.filter(r => r.viewport === vp.name);
    for (const r of vpResults) {
      const icon = r.status === 'OK' ? '✅' : r.status === 'SKIP' ? '⏭️' : '❌';
      console.log(`  ${icon} ${r.page}`);
      for (const issue of r.issues) {
        console.log(`     → ${issue}`);
      }
    }
    console.log('');
  }

  await browser.close();
})();
