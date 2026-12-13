"""Exercise the offline equipment lessons at desktop and mobile widths."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
url = (root / 'dist/Chip_to_Board.html').as_uri()
machines = ('sputter', 'plating', 'exposure', 'cmp', 'bonding')
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width in (1440, 390, 360):
        ctx = browser.new_context(offline=True, viewport={'width':width, 'height':900},
                                  is_mobile=width < 600, has_touch=width < 600)
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: errors.append(r.url) if r.url.startswith('http') else None)
        q = page.locator
        page.goto(url)
        q('.glass-entry a[href="#equipment/sputter"]').click()
        for i, kind in enumerate(machines):
            q('.machine-nav a').nth(i).click()
            expect(q('.machine-nav a').nth(i)).to_have_attribute('aria-current', 'page')
            drawing = q('.machine figure svg')
            expect(drawing).to_have_attribute('data-asset-id', f'EQ{i+1:02}')
            trial = drawing.get_attribute('aria-label')
            q('.machine-toolbar button').first.click()
            assert drawing.get_attribute('aria-label') != trial
            q('.machine-toolbar button').last.click()
            expect(drawing).to_have_attribute('aria-label', trial)
            slider = q('.machine input')
            for attr in ('min','max'):
                slider.fill(slider.get_attribute(attr))
                expect(q('.machine-toolbar button').last).to_have_attribute('aria-pressed','true')
            q('.machine-input button').click()
            expect(drawing).to_have_attribute('aria-label',trial)
            q('.machine figcaption button').click()
            expect(q('.machine-zoom')).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            q('.machine figcaption button').click()
            assert q('.machine tbody tr').count() == 2
            assert q('.machine-products a').count() == 2
            q('.machine summary').click()
            assert q('.machine details a').count() >= 1
            with page.expect_download() as saved:
                q('.machine-actions a').first.click()
            note = saved.value.path().read_text(encoding='utf-8-sig')
            assert saved.value.suggested_filename == f'APEL_{kind}_comparison.txt'
            assert all(s in note for s in ('Educational Example','https://',q('main h1').inner_text()))
            if os.getenv('SHOTS') and i == 2:
                page.evaluate('scrollTo(0,0)')
                page.screenshot(path=f'{os.environ["SHOTS"]}/equipment-{width}.png')
            q('.machine-actions a').last.click()
            expect(q('.bb-head')).to_be_in_viewport()
            q(f'.book-resources a[href="#equipment/{kind}"]').click()
            page.reload()
            expect(drawing).to_have_attribute('aria-label', trial)
        assert not errors,errors
        print('PASS',width,'five labs, diagrams, controls, exports, chapter links, reload')
        ctx.close()
    browser.close()
