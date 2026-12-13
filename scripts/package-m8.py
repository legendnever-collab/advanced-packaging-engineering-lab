"""After npm run build, create and exercise a standalone book and the offline kit."""
from pathlib import Path
from urllib.parse import unquote_to_bytes
import zipfile, shutil, http.server, threading, functools, csv, tempfile, os
from playwright.sync_api import sync_playwright,expect
import argparse
args=argparse.ArgumentParser(description=__doc__)
args.add_argument('--equipment',action='store_true',help='Include equipment notes and validate the EQ illustration pack')
args.add_argument('--integrated',action='store_true',help='Package the whole course with rotation maps')
options=args.parse_args()
equipment=options.equipment or options.integrated
edition='Integrated' if options.integrated else 'Equipment' if equipment else 'Deep'
root=Path(__file__).resolve().parents[1]
out=root/'dist'
html=out/'Chip_to_Board.html'
assert html.read_bytes()==(root/'review/Chip_to_Board.html').read_bytes()
shutil.copy(html,out/f'APEL_{edition}_Chip_to_Board.html')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    dest=Path(tmp)/'unpacked'
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=b.new_page(offline=True)
    with zipfile.ZipFile(out/f'APEL_{edition}_Offline.zip','w',zipfile.ZIP_DEFLATED) as z:
        z.write(root/'review/START_HERE.html','START_HERE.html')
        z.write(html,html.name)
        z.write(root/'content/book/coupon-example.csv','APEL_Coupon_Example.csv')
        for chapter,selector in [(9,'.doe-files a'),(10,'.dr-tools a')]:
            p.goto(html.as_uri()+'#chapter/'+str(chapter))
            p.locator(selector).first.wait_for(state='visible')
            for link in p.locator(selector).all():
                with p.expect_download() as d:link.click()
                z.write(d.value.path(),d.value.suggested_filename)
        for n in range(1,11):
            p.goto(html.as_uri()+f'#chapter/{n}/deep')
            expect(p.locator('.bb')).to_have_attribute('aria-label',f'{n}장 심화 강의')
            # Use the same bytes as the download, without depending on a browser's batch download limit.
            link=p.locator('.bb-end a').first
            name=link.get_attribute('download')
            assert name==f'APEL_Chapter_{n:02}.txt'
            head,body=link.get_attribute('href').split(',',1)
            assert head=='data:text/plain;charset=utf-8'
            z.writestr('Notes/'+name,unquote_to_bytes(body))
        for kind in (('sputter','plating','exposure','cmp','bonding') if equipment else ()):
            p.goto(html.as_uri()+'#equipment/'+kind)
            link=p.locator('.machine-actions a').first
            name=link.get_attribute('download')
            assert name == f'APEL_{kind}_comparison.txt'
            head,body=link.get_attribute('href').split(',',1)
            assert head == 'data:text/plain;charset=utf-8'
            z.writestr('Equipment/'+name,unquote_to_bytes(body))
            if options.integrated:
                p.goto(html.as_uri()+'#compare/'+kind)
                expect(p.locator('.cm-download a')).to_have_count(2)
                for item in p.locator('.cm-download a').all():
                    name=item.get_attribute('download')
                    assert name in (f'APEL_{kind}_maps.csv',f'APEL_{kind}_plan.txt')
                    body=item.get_attribute('href').split(',',1)[1]
                    z.writestr('Comparison/'+name,unquote_to_bytes(body))
    with zipfile.ZipFile(out/f'APEL_{edition}_Offline.zip') as z:
        assert z.testzip() is None
        z.extractall(dest)
        print(z.namelist())
    if options.integrated:
        assert len(list((dest/'Comparison').glob('*.csv')))==5
        for file in (dest/'Comparison').glob('*.csv'):
            with file.open(encoding='utf-8-sig') as stream:
                assert len(list(csv.DictReader(stream)))==36
            plan=file.with_name(file.name.replace('_maps.csv','_plan.txt'))
            assert '확인 시험' in plan.read_text(encoding='utf-8-sig')
    for n in range(1,11):
        note=(dest/'Notes'/f'APEL_Chapter_{n:02}.txt').read_text(encoding='utf-8-sig')
        assert note.startswith(f'APEL · 제 {n}장') and 'https://' in note and len(note)>800
    assert (dest/html.name).read_bytes()==html.read_bytes()
    assert len(list(csv.DictReader((dest/'APEL_M7_Coupons.csv').open(encoding='utf-8-sig'))))==24
    assert 'A · 2.5D 병렬 우선 검증' in (dest/'APEL_M8_Review.txt').read_text()
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(dest)))
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    try:
        for url in [(dest/'START_HERE.html').as_uri(),f'http://127.0.0.1:{srv.server_port}/START_HERE.html']:
            p=b.new_page(offline=url.startswith('file:'))
            p.set_default_timeout(6500)
            selectors=['.book-cover','.dr-lab','.doe-lab','.rl-exp','.fa-panel','.cp-intro','.bb-head']
            if equipment: selectors.append('.machine-studio')
            if options.integrated: selectors.append('.cm-plate')
            for i,sel in enumerate(selectors):
                p.goto(url)
                if not i:p.pdf(path=str(out/'start.pdf'),prefer_css_page_size=True)
                p.locator('header a').nth(i).click()
                expect(p.locator(sel).first).to_be_visible()
                if i==6:expect(p.locator('.bb-head')).to_be_in_viewport()
                if i==1:
                    p.locator('[aria-label="시험 이력"] button').nth(2).click()
                    expect(p.locator('.dr-answer strong')).to_contain_text('B · 3D')
            print('PASS',url.split(':')[0], len(selectors),'links and fixture change')
    finally:
        srv.shutdown()
        srv.server_close()
    with zipfile.ZipFile(out/('APEL_Equipment_Figures.zip' if equipment else 'APEL_V8_Decision.zip')) as z:
        assert z.testzip() is None
        z.extractall(Path(tmp)/'gallery')
    g=b.new_page(offline=True)
    g.goto((Path(tmp)/'gallery/index.html').as_uri())
    images=g.locator('img')
    assert images.count()==(10 if equipment else 12)
    assert images.evaluate_all('xs=>xs.every(x=>x.naturalWidth>0)')
    print('PASS offline diagram gallery')
    b.close()
