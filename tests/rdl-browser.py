"""Offline acceptance for legacy routes and RDL. Set CHROMIUM to a local binary."""
import json, os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'content/rdl.json').read_text())
uri=(root/'dist/Packaging_Lab_M4.html').as_uri()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--disable-gpu','--allow-file-access-from-files'])
    ctx=browser.new_context(offline=True)
    page=ctx.new_page()
    page.goto((root/'tests/browser.html').as_uri())
    page.click('#run')
    page.wait_for_selector('#run:enabled',timeout=120000)
    log=page.locator('#status').inner_text()
    print(log,flush=True)
    assert log.count('PASS')==3
    for width in (1440,390,360):
        page.set_viewport_size({'width':width,'height':900})
        page.goto(uri+"#assembly")
        expect(page.locator('h1')).to_have_text('Die → FC-BGA → PCB')
        for target,dest in [('.board-target','#build-up'),('main a[href="#process/proc-tgv"]','#process/proc-tgv'),('.trace-target','#rdl/N1')]:
            page.click(target)
            page.wait_for_url('**/'+uri.split('/')[-1]+dest)
            if 'rdl' not in dest:
                page.go_back()
                page.wait_for_selector('.assembly-map')
        page.get_by_text('N2 선택',exact=True).click()
        expect(page.locator('[data-drawing="M2-N2"]')).to_be_visible()
        for i,(name,_) in enumerate(data['stages']):
            page.get_by_role('button',name=name,exact=True).click()
            for route,_ in data['routes']:
                img=page.locator(f'[data-drawing="M2-{route}-{i}"]')
                assert img.evaluate('x=>x.decode().then(()=>x.naturalWidth>0)')
        page.get_by_text('이전 단면',exact=True).click()
        expect(page.locator('[data-drawing="M2-SAP-3"]')).to_be_visible()
        page.get_by_text('다음 단면',exact=True).click()
        for case in data['cases']:
            page.get_by_role('button',name=case['title']).click()
            for row in [['Post-strip','Net 종단','Net 간 통전'],*case['plans']]:
                for field,v in zip(['다음 Coupon','검사 위치','측정 방법'],row):
                    page.get_by_label(field,exact=True).select_option(v)
                page.get_by_text('검사 결과 확인',exact=True).click()
                expect(page.get_by_role('status')).to_contain_text(row[3] if len(row)>3 else '공통 Cu')
            page.locator('textarea').fill('예측과 반증 관찰')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.goto(uri+'#rdl/N2')
        expect(page.locator('[data-drawing="M2-N2"]')).to_be_visible()
        print('PASS M2',width,flush=True)
    browser.close()
