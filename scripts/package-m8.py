"""After npm run build, create and exercise a standalone book and the offline kit."""
from pathlib import Path
import zipfile, shutil, http.server, threading, functools, csv, tempfile, os
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
out=root/'dist'
html=out/'Chip_to_Board.html'
assert html.read_bytes()==(root/'review/Chip_to_Board.html').read_bytes()
shutil.copy(html,out/'APEL_M8_Chip_to_Board.html')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    dest=Path(tmp)/'unpacked'
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=b.new_page(offline=True)
    with zipfile.ZipFile(out/'APEL_M8_Offline.zip','w',zipfile.ZIP_DEFLATED) as z:
        z.write(root/'review/START_HERE.html','START_HERE.html')
        z.write(html,html.name)
        z.write(root/'content/book/coupon-example.csv','APEL_Coupon_Example.csv')
        for chapter,selector in [(9,'.doe-files a'),(10,'.dr-tools a')]:
            p.goto(html.as_uri()+'#chapter/'+str(chapter))
            p.locator(selector).first.wait_for(state='visible')
            for link in p.locator(selector).all():
                with p.expect_download() as d:link.click()
                z.write(d.value.path(),d.value.suggested_filename)
    with zipfile.ZipFile(out/'APEL_M8_Offline.zip') as z:
        assert z.testzip() is None
        z.extractall(dest)
        print(z.namelist())
    assert (dest/html.name).read_bytes()==html.read_bytes()
    assert len(list(csv.DictReader((dest/'APEL_M7_Coupons.csv').open(encoding='utf-8-sig'))))==24
    assert 'A · 2.5D 병렬 우선 검증' in (dest/'APEL_M8_Review.txt').read_text()
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(dest)))
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    try:
        for url in [(dest/'START_HERE.html').as_uri(),f'http://127.0.0.1:{srv.server_port}/START_HERE.html']:
            p=b.new_page(offline=url.startswith('file:'))
            p.set_default_timeout(6500)
            for i,sel in enumerate(['.book-cover','.dr-lab','.doe-lab','.rl-exp','.fa-panel','.cp-intro']):
                p.goto(url)
                if not i:p.pdf(path=str(out/'start.pdf'),prefer_css_page_size=True)
                p.locator('header a').nth(i).click()
                expect(p.locator(sel).first).to_be_visible()
                if i==1:
                    p.locator('[aria-label="시험 이력"] button').nth(2).click()
                    expect(p.locator('.dr-answer strong')).to_contain_text('B · 3D')
            print('PASS',url.split(':')[0], '6 links and fixture change')
    finally:
        srv.shutdown()
        srv.server_close()
    with zipfile.ZipFile(out/'APEL_V8_Decision.zip') as z:
        assert z.testzip() is None
        z.extractall(Path(tmp)/'gallery')
    g=b.new_page(offline=True)
    g.goto((Path(tmp)/'gallery/index.html').as_uri())
    assert g.locator('img').evaluate_all('xs=>xs.length===12 && xs.every(x=>x.naturalWidth>0)')
    print('PASS offline diagram gallery')
    b.close()
