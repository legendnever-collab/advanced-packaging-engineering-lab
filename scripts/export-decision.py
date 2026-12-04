"""Export the three DR masters as twelve SVG/PNG pairs with offline gallery and sources."""
from pathlib import Path
import os, json, shutil, zipfile, struct
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
out=root/'dist'/'V8_Decision'
out.mkdir(exist_ok=True)
manifest=json.loads((root/'illustrations/decision/manifest.json').read_text())
frames=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=b.new_page(offline=True,viewport={'width':1440,'height':960})
    page.goto((root/'dist/Chip_to_Board.html').as_uri()+'#chapter/10')
    render=b.new_page(offline=True,viewport={'width':1920,'height':1200})
    for asset in manifest['assets']:
        key=asset['id']
        img=page.locator('svg[data-frame="'+key+'"]')
        for i,state in enumerate(asset['frames']):
            page.locator('.dr-tools button').click()
            def pick(name,j):page.locator('[aria-label="'+name+'"] button').nth(j).click()
            if key in ['DR01','DR02']:
                pick('구조',int(key[-1])-1)
                pick('경로',i)
            else:
                if i==0:page.locator('.dr-controls input').first.fill('-0.4')
                if i>=2:pick('구조',1)
                if i==3:pick('시험 이력',3)
            name=key+'-'+state
            svg=img.evaluate("""s=>{let c=s.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');return c.outerHTML}""")
            assert ET.fromstring(svg).find('{http://www.w3.org/2000/svg}title') is not None
            (out/(name+'.svg')).write_text(svg)
            render.set_content('<style>body{margin:0}svg{width:1920px;display:block}</style>'+svg)
            png=render.locator('svg').screenshot(path=str(out/(name+'.png')))
            assert struct.unpack('>I',png[16:20])[0]==1920
            frames.append(name)
    refs=page.locator('.dr-refs p').evaluate_all("a=>a.map(n=>[n.textContent,n.querySelector('a').href])")
    assert len(refs)==7
    b.close()
assert len(set(frames))==12
import runpy
runpy.run_path(str(root/'scripts/audit-illustrations.py'))
for f in ['audit.txt','catalog.csv']:
    shutil.copy(root/'dist/catalog'/f,out/f)
for f in ['illustrations/MATERIAL_PALETTE.json','illustrations/decision/Frames.tsx','illustrations/decision/manifest.json','src/models/decision.ts','content/book/decision.ts']:
    target=out/'source'/f
    target.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy(root/f,target)
(out/'references.txt').write_text('\n\n'.join('\n'.join(r) for r in refs))
manifest.update(source='source/illustrations/decision/Frames.tsx',references='references.txt',files=frames)
(out/'manifest.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False))
(out/'index.html').write_text("""<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>APEL V8 · Decision Review</title>
<style>body{max-width:1400px;margin:auto;padding:24px;color:#15353c;background:#f8f8f3;font:16px/1.6 system-ui}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:16px}figure{margin:0;background:white;padding:15px}img{width:100%}a{color:#176a68}</style>
<h1>V8 · Chiplet, HBM &amp; CPO</h1><p>Rev 1 · DR01과 DR02는 병렬 및 적층 로직의 비축척 단면이다. DR03은 동일 반경의 모드 두 개를 FAU 기준으로 비교한다. 초록 실선은 FAU, 적갈색 점선은 PIC다.</p>
<p><a href="catalog.csv">Catalog CSV</a> · <a href="audit.txt">교차 점검</a> · <a href="references.txt">출처와 한계</a> · <a href="manifest.json">Manifest</a> · <a href="source/illustrations/decision/Frames.tsx">Parametric template</a></p><main>"""+
''.join(f'<figure><img src="{n}.svg" alt="{n}"><figcaption>{n}　<a href="{n}.svg">SVG</a> · <a href="{n}.png">PNG</a></figcaption></figure>' for n in frames)+'</main></html>')
with zipfile.ZipFile(root/'dist/APEL_V8_Decision.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(out.rglob('*')):
        if f.is_file():z.write(f,f.relative_to(out))
print('PASS V8',len(frames),'pairs at 1920 px')
