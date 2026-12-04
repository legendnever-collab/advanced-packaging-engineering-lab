"""Exercise isolated coupon data, error recovery, downloads and offline navigation."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright, expect

root=Path(__file__).resolve().parents[1]
url=os.getenv('BOOK_URL',(root/'dist/Chip_to_Board.html').as_uri())
sample=(root/'content/book/coupon-example.csv').read_bytes()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width in [1440,390,360]:
        ctx=browser.new_context(viewport={'width':width,'height':880},offline=url.startswith('file:'),
                                is_mobile=width<600,has_touch=width<600)
        p=ctx.new_page()
        p.set_default_timeout(4500)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
        p.goto(url)
        q=p.locator
        q('.glass-entry a[href="#coupon"]').click()
        expect(q('.cp-board')).to_have_count(0)
        q('.cp-tools button').first.click()
        expect(q('.cp-note')).to_contain_text('높이 낮음 · Gap 높음')
        expect(q('.cp-board')).to_contain_text('EDUCATIONAL EXAMPLE')
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if os.getenv('SHOTS'): p.screenshot(path=os.environ['SHOTS']+'/'+str(width)+'.png',full_page=True)
        q('.cp-map button').first.click()
        expect(q('.cp-note')).to_contain_text('도통은 안정')
        q('.cp-map button').nth(6).click()
        expect(q('.cp-note')).to_contain_text('C1 단면 누락')
        q('.cp-grid select').select_option('2')
        q('.cp-map button').nth(4).click()
        expect(q('.cp-note')).to_contain_text('대조점을 선택')
        with p.expect_download() as download:
            q('.cp-tools a').click()
        assert download.value.path().read_bytes().removeprefix(b'\xef\xbb\xbf')==sample
        def load(data):
            q('.cp-tools input').set_input_files({'name':'coupon.csv','mimeType':'text/csv','buffer':data})
        load(sample.replace(b'DEMO-01',b'LOCAL-02'))
        expect(q('.cp-board')).to_contain_text('LOCAL-02')
        expect(q('.cp-board')).not_to_contain_text('DEMO-01')
        expect(q('.cp-note')).to_contain_text('대조점 선택 필요')
        q('.cp-grid select').select_option('0')
        expect(q('.cp-note')).to_contain_text('Gap 구간 겹침')
        q('.cp-grid select').select_option('4')
        expect(q('.cp-note')).to_contain_text('접촉 부족')
        load(sample.replace(b'A1,1,3',b'A1,1,2'))
        expect(q('[role=alert]')).to_contain_text('2행')
        expect(q('.cp-board')).to_have_count(0)
        load(b'\xff')
        expect(q('[role=alert]')).to_contain_text('UTF-8')
        load(sample)
        expect(q('.cp-board')).to_contain_text('DEMO-01')
        p.get_by_role('button',name='비우기',exact=True).click()
        expect(q('.cp-board')).to_have_count(0)
        load(sample)
        for el in q('.coupon summary').all(): el.click()
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        q('.coupon header a').click()
        q('.diag .cp-link').click()
        expect(q('.cp-intro')).to_be_visible()
        p.reload()
        expect(q('.cp-intro')).to_be_visible()
        assert not errors,errors
        print('PASS',width,'coupon map / file import / download / errors / reset / navigation')
        ctx.close()
    browser.close()
