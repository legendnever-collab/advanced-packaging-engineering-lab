"""Export the four FA masters as thirteen SVG/PNG pairs with offline gallery and sources."""
from pathlib import Path
import os, json, shutil, zipfile, struct
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
out=root/'dist'/'V6_Inspection'
out.mkdir(exist_ok=True)
manifest=json.loads((root/'illustrations/inspection/manifest.json').read_text())
frames=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=b.new_page(offline=True,viewport={'width':1440,'height':960})
    page.goto((root/'dist/Chip_to_Board.html').as_uri()+'#chapter/8')
    render=b.new_page(offline=True,viewport={'width':1920,'height':1200})
    for asset in manifest['assets']:
        key=asset['id']
        img=page.locator('svg[data-frame="'+key+'"]')
        for i,state in enumerate(asset['frames']):
            page.locator('.fa-reset').click()
            page.locator('.fa-panel > .fa-choices button').nth(int(key[-1])-1).click()
            def slide(n,v):page.locator('.fa-range input').nth(n).fill(str(v))
            def click(sel):page.locator(sel).click()
            if key=='FA01' and i==1:slide(0,0.9)
            if state in ('B2','control'):click('.fa-top button:last-child')
            if key=='FA02':slide(0,[0,30,-30][i])
            if key=='FA03' and i:
                slide(0,10)
                if i==2:click('.fa-action')
            if key=='FA04' and i:
                if i==2:click('.fa-controls .fa-choices button:last-child')
                click('.fa-action')
            name=key+'-'+state
            svg=img.evaluate("""s=>{let c=s.cloneNode(true);c.setAttribute('xmlns','http://www.w3.org/2000/svg');return c.outerHTML}""")
            assert ET.fromstring(svg).find('{http://www.w3.org/2000/svg}title') is not None
            (out/(name+'.svg')).write_text(svg)
            render.set_content('<style>body{margin:0}svg{width:1920px;display:block}</style>'+svg)
            png=render.locator('svg').screenshot(path=str(out/(name+'.png')))
            assert struct.unpack('>I',png[16:20])[0]==1920
            frames.append(name)
    refs=page.locator('.fa-refs p').evaluate_all("a=>a.map(n=>[n.textContent,n.querySelector('a').href])")
    assert len(refs)==7
    b.close()
assert len(set(frames))==13
for f in ['illustrations/inspection/Frames.tsx','illustrations/inspection/manifest.json','src/models/inspection.ts','content/book/inspection.ts']:
    target=out/'source'/f
    target.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy(root/f,target)
(out/'references.txt').write_text('\n\n'.join('\n'.join(r) for r in refs))
manifest.update(source='source/illustrations/inspection/Frames.tsx',references='references.txt',files=frames)
(out/'manifest.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False))
(out/'index.html').write_text("""<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>APEL V6 · Inspection</title>
<style>body{max-width:1400px;margin:auto;padding:24px;color:#15353c;background:#f8f8f3;font:16px/1.6 system-ui}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:16px}figure{margin:0;background:white;padding:15px}img{width:100%}a{color:#176a68}</style>
<h1>V6 · Materials &amp; Inspection</h1><p>Rev 1 · FA01–04는 가상 검사 도면이다. FA02의 점선은 틈의 가정 위치다. FA03은 상대 시간, FA04는 틈의 수직 크기를 과장한 단면이다.</p>
<p><a href="references.txt">출처와 한계</a> · <a href="manifest.json">Manifest</a> · <a href="source/illustrations/inspection/Frames.tsx">Parametric template</a></p><main>"""+
''.join(f'<figure><img src="{n}.svg" alt="{n}"><figcaption>{n}　<a href="{n}.svg">SVG</a> · <a href="{n}.png">PNG</a></figcaption></figure>' for n in frames)+'</main></html>')
with zipfile.ZipFile(root/'dist/APEL_V6_Inspection.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(out.rglob('*')):
        if f.is_file():z.write(f,f.relative_to(out))
print('PASS V6',len(frames),'pairs at 1920 px')
