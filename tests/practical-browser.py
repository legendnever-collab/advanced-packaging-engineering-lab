"""Walk the local, self-contained practical course. No external requests allowed."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
url = os.environ.get('BOOK_URL', (root/'dist/Chip_to_Board.html').as_uri())
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    print(browser.version)
    for width in (1440, 390, 360):
        ctx = browser.new_context(offline=url.startswith('file:'), is_mobile=width<600,
            has_touch=width<600, viewport={'width':width,'height':850})
        page = ctx.new_page()
        page.set_default_timeout(4500)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: errors.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
        page.goto(url)
        q = page.locator
        for n, start in [(4,0),(5,9),(6,11)]:
            q('.glass-entry a').nth(n-4).click()
            q('.go-glass').click()
            expect(q('.practice h2')).to_be_in_viewport()
            assert q('.stage select').input_value()==str(start)
            q('.reading button').first.click()
            expect(q('[data-drawing="GX04"]')).to_have_count(1)
            if n<6:
                q('.book-brand').click()
        view = q('.drawing svg')
        previous = None
        for i in range(17):
            q('.stage select').select_option(str(i))
            after = view.inner_html()
            q('.drawing button').first.click()
            before = view.inner_html()
            assert before!=after and (previous is None or previous==before), i
            previous = after
            q('.drawing button').last.click()
            for k in (0,1):
                q('.svg-action').nth(k).click()
                expect(q('.panel .eq').first).to_be_visible()
                assert q('.panel .eq a').first.get_attribute('href').startswith('https://')
                if k: assert '가상 관찰' in q('.panel').inner_text()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        q('.step-nav button').first.click()
        assert q('.stage select').input_value()=='15'
        q('.step-nav button').last.click()
        q('.costs summary').click()
        expect(q('.costs .eq')).to_have_count(4)
        for price in ['42,779,000','120,000,000','254,225,200','€1.5–2.5']:
            assert price in q('.costs').inner_text()
        q('.costs button').click()
        expect(q('.costs .eq')).to_have_count(39)
        assert all(u.startswith('https://') for u in q('.costs a').evaluate_all('els=>els.map(e=>e.href)'))
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        q('.costs summary').click()
        q('.joints summary').click()
        shapes=set()
        for btn in q('.joints button').all():
            btn.click()
            shapes.add(q('.joints svg').inner_html())
            expect(q('.joints .eq').first).to_be_visible()
        assert len(shapes)==6
        q('.maps button').nth(13).click()
        expect(q('.maps [aria-pressed=true]')).to_have_count(3)
        assert all('B2' in b.inner_text() for b in q('.maps [aria-pressed=true]').all())
        q('.maps button').nth(2).click()
        q('.diag summary').click()
        assert '젖음 불량' in q('.diag details').inner_text()
        q('.diag > button').click()
        assert '접촉 부족' in q('.diag details').inner_text()
        q('.rfq summary').click()
        expect(q('.accept > div')).to_have_count(17)
        q('.rfq textarea').fill('가상 Coupon 검수')
        with page.expect_download() as d:
            q('.rfq button').click()
        assert d.value.path().read_text(encoding='utf-8-sig')=='가상 Coupon 검수'
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert not errors,errors
        print('PASS',width,'17 stages / 39 equipment entries / 6 joints / aligned maps / RFQ')
        ctx.close()
    browser.close()
