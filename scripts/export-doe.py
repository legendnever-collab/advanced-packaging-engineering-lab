"""Export the three DE masters as twelve SVG/PNG pairs with offline gallery and sources."""
from pathlib import Path
import os, json, shutil, zipfile, struct
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
out=root/'dist'/'V7_DOE'
out.mkdir(exist_ok=True)
manifest=json.loads((root/'illustrations/doe/manifest.json').read_text())
frames=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=b.new_page(offline=True,viewport={'width':1440,'height':960})
    page.goto((root/'dist/Chip_to_Board.html').as_uri()+'#chapter/9')
    render=b.new_page(offline=True,viewport={'width':1920,'height':1200})
    for asset in manifest['assets']:
        key=asset['id']
        img=page.locator('svg[data-frame="'+key+'"]')
        for i,state in enumerate(asset['frames']):
            page.locator('.doe-reset').click()
            def pick(name,j):page.locator('[aria-label="'+name+'"] button').nth(j).click()
            if key=='DE01':
                if i<3:pick('가상 사례',i)
                if i in [3,4]:pick('측정 응답',i-2)
                if i==5:pick('기록 상태',1)
            elif key=='DE02':pick('Lot 선택',i)
            else:pick('CPO 경로',i)
            name=key+'-'+state
            svg=img.evaluate("""s=>{let c=s.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');return c.outerHTML}""")
            assert ET.fromstring(svg).find('{http://www.w3.org/2000/svg}title') is not None
            (out/(name+'.svg')).write_text(svg)
            render.set_content('<style>body{margin:0}svg{width:1920px;display:block}</style>'+svg)
            png=render.locator('svg').screenshot(path=str(out/(name+'.png')))
            assert struct.unpack('>I',png[16:20])[0]==1920
            frames.append(name)
    refs=page.locator('.doe-refs p').evaluate_all("a=>a.map(n=>[n.textContent,n.querySelector('a').href])")
    assert len(refs)==6
    b.close()
assert len(set(frames))==12
for f in ['illustrations/doe/Frames.tsx','illustrations/doe/manifest.json','src/models/doe.ts','content/book/doe.ts']:
    target=out/'source'/f
    target.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy(root/f,target)
(out/'references.txt').write_text('\n\n'.join('\n'.join(r) for r in refs))
manifest.update(source='source/illustrations/doe/Frames.tsx',references='references.txt',files=frames)
(out/'manifest.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False))
(out/'index.html').write_text("""<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>APEL V7 · DOE</title>
<style>body{max-width:1400px;margin:auto;padding:24px;color:#15353c;background:#f8f8f3;font:16px/1.6 system-ui}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:16px}figure{margin:0;background:white;padding:15px}img{width:100%}a{color:#176a68}</style>
<h1>V7 · Virtual Process Lab &amp; DOE</h1><p>Rev 1 · DE01은 가상 2×2 실험의 평균, DE02는 Lot별 실행 순서, DE03은 CPO의 전기·광학·열 경로를 보여 주는 비축척 단면이다.</p>
<p><a href="references.txt">출처와 한계</a> · <a href="manifest.json">Manifest</a> · <a href="source/illustrations/doe/Frames.tsx">Parametric template</a></p><main>"""+
''.join(f'<figure><img src="{n}.svg" alt="{n}"><figcaption>{n}　<a href="{n}.svg">SVG</a> · <a href="{n}.png">PNG</a></figcaption></figure>' for n in frames)+'</main></html>')
with zipfile.ZipFile(root/'dist/APEL_V7_DOE.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(out.rglob('*')):
        if f.is_file():z.write(f,f.relative_to(out))
print('PASS V7',len(frames),'pairs at 1920 px')
