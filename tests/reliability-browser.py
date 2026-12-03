"""Exercise chapter 7 offline, including control state, evidence links and plan exports."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os
root=Path(__file__).resolve().parents[1]
url=os.getenv('BOOK_URL',(root/'dist/Chip_to_Board.html').as_uri())
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width in [1440,390,360]:
        ctx=b.new_context(viewport={'width':width,'height':900},offline=url.startswith('file:'),is_mobile=width<600,has_touch=width<600)
        p=ctx.new_page()
        p.set_default_timeout(5500)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
        q=p.locator
        p.goto(url)
        q('.glass-entry a[href="#chapter/7"]').click()
        expect(q('.chapter-index [aria-current]')).to_have_text('07')
        expect(q('.rl-exp output')).to_have_text('71.90 µm')
        assert q('.reliability svg').count()==3
        def fits():
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        fits()
        if os.getenv('SHOTS'):p.screenshot(path=os.environ['SHOTS']+'/m5-'+str(width)+'.png',full_page=True)
        for canvas in q('.rl-canvas').all():
            canvas.locator('button').click()
            assert canvas.locator('.rl-wide').evaluate('e=>e.scrollWidth>e.clientWidth')
            canvas.locator('button').click()
        for group in ['#rl01','#rl04']:
            shapes=set()
            for button in q(group+' .rl-switch button').all():
                button.click()
                shapes.add(q(group+' svg').inner_html())
                fits()
            assert len(shapes)==3
        def slide(i,value):
            q('.rl-range input').nth(i).fill(str(value))
        for temp,text in [(20,'0.00'),(78,'30.59'),(100,'71.90')]:
            slide(0,temp)
            if temp==78:assert abs(float(q('.rl-exp output').inner_text().split()[0])-30.595)<0.006
            else:expect(q('.rl-exp output')).to_have_text(text+' µm')
        slide(1,20)
        expect(q('.rl-exp output')).to_have_text('143.80 µm')
        q('.rl-exp figcaption .rl-link').click()
        expect(q('.rl-exp output')).to_have_text('71.90 µm')
        slide(3,0)
        expect(q('.rl-bar output')).to_have_text('0.00 MPa')
        slide(2,10)
        slide(3,100)
        expect(q('.rl-bar output')).to_have_text('-10.00 MPa')
        assert q('.rl-range input').first.bounding_box()['width']>190
        assert q('.rl-sequence figcaption').first.evaluate('x=>parseFloat(getComputedStyle(x).fontSize)>=14')
        for i,phrase in enumerate(['독립 Coupon','직교 단면','미판정']):
            q('.rl-result button').nth(i).click()
            expect(q('.rl-result [aria-live]')).to_contain_text(phrase)
        for i,btn in enumerate(q('.rl-doe button').all()):
            btn.click()
            expect(q('.rl-doe dd')).to_have_count(7)
            with p.expect_download() as event:q('.rl-doe a').click()
            data=event.value.path().read_text(encoding='utf-8-sig')
            assert btn.inner_text() in data and all(s in data for s in q('.rl-doe dd').all_inner_texts())
            fits()
        for el in q('.reliability summary').all(): el.click()
        expect(q('.rl-sources a')).to_have_count(7)
        fits()
        q('.reliability .cp-link').click()
        expect(q('.cp-intro')).to_be_visible()
        q('.coupon .cp-link').click()
        p.reload()
        expect(q('.rl-exp output')).to_have_text('71.90 µm')
        q('.book-turn a').first.click()
        expect(p).to_have_url(url+'#chapter/6')
        assert not errors,errors
        print('PASS M5',width,'three sequences / thermal / restraint / three saved plans / links',flush=True)
        ctx.close()
    b.close()
