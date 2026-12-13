"""Verify the rotation experiment, import integrity, and local report round trips."""
from pathlib import Path
import os, re
from playwright.sync_api import sync_playwright, expect

root=Path(__file__).resolve().parents[1]
url=os.getenv('BOOK_URL',(root/'dist/Chip_to_Board.html').as_uri())
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width in (1440,390,360):
        page=browser.new_page(offline=url.startswith('file:'),viewport={'width':width,'height':950},
                             has_touch=width<600,is_mobile=width<600)
        page.set_default_timeout(7000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
        q=page.locator
        page.goto(url)
        q('.glass-entry a[href="#compare/plating"]').click()
        for kind in ('plating','exposure','cmp','sputter','bonding'):
            q(f'.comparison nav a[href="#compare/{kind}"]').click()
            expect(q('.comparison [aria-current]')).to_have_attribute('href','#compare/'+kind)
            expect(q('.cm-results h3')).to_have_count(2)
            expect(q('.cm-plate svg [role=button]')).to_have_count(18)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            for i in (0,1,2):
                q('.cm-plate .cm-switch button').nth(i).click()
                expect(q('.cm-plate .cm-switch button').nth(i)).to_have_attribute('aria-pressed','true')
                expect(q('.cm-plate svg [aria-pressed=true]').first).to_have_attribute('aria-label',
                    re.compile('Stage '+('A3' if i==0 else 'C1')+' · Coupon A3'))
            q('.cm-plate svg [role=button]').nth(0).press('Enter')
            expect(q('.cm-guide h3')).to_contain_text('A1')
            q('.cm-caption button').click()
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            q('.cm-caption button').click()
            for btn in q('.cm-section button').all():
                btn.click()
                expect(btn).to_have_attribute('aria-pressed','true')
                assert q('.cm-section img').evaluate('img=>img.decode().then(()=>img.naturalWidth>0)')
                expect(q('.cm-section img')).to_have_attribute('alt',re.compile(btn.inner_text()))
            q('.cm-edit summary').click()
            field=q('.cm-edit input[aria-label="A0 A1"]')
            field.fill('')
            expect(q('.cm-results')).to_have_count(0)
            expect(q('.cm-download')).to_have_count(0)
            field.fill('0.0312')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            q('fieldset input').first.check()
            with page.expect_download() as saved:q('.cm-download a').last.click()
            report=saved.value.path().read_text(encoding='utf-8-sig')
            assert '0.0312' in report and '미선택' not in report and 'https://' in report
            with page.expect_download() as saved:q('.cm-download a').first.click()
            csv=saved.value.path().read_bytes()
            assert len(csv.decode('utf-8-sig').splitlines())==37
            q('.cm-files button').click()
            upload=q('.cm-files input[type=file]')
            upload.set_input_files(dict(name='demo.csv',mimeType='text/csv',buffer=csv))
            expect(q('.cm-caption')).to_contain_text('로컬 CSV')
            expect(field).to_have_value('0.0312')
            upload.set_input_files(dict(name='demo.csv',mimeType='text/csv',buffer=csv.replace(b',um,',b',nm,',1)))
            expect(q('.cm-edit [role=alert]')).to_contain_text('가져오기 실패')
            expect(field).to_have_value('0.0312')
            q('.cm-links a').first.click()
            q('.machine-actions a[href="#compare/'+kind+'"]').click()
            expect(q('.cm-caption')).to_contain_text('가상 예시')
            page.reload()
            expect(q('.cm-results h3')).to_have_count(2)
        assert not errors,errors
        print('PASS',width,'5 processes, 3 views, keyboard, editing, CSV and TXT',flush=True)
        page.close()
    browser.close()
