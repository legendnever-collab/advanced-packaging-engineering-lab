"""Generate editable SVG frames, 3x PNGs and a local gallery from the offline book."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[1]
out=root/'dist'/'practical-gallery'
out.mkdir(exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    page=b.new_page(offline=True,device_scale_factor=3,viewport=dict(width=1440,height=1000))
    page.goto((root/'dist/Chip_to_Board.html').as_uri()+'#chapter/6')
    names=[]
    def save(locator,name):
        svg=locator.evaluate("""s=>{const f=s.cloneNode(true);
         f.querySelectorAll('.svg-action').forEach(e=>e.remove());
         f.setAttribute('xmlns','http://www.w3.org/2000/svg');
         f.setAttribute('font-family','sans-serif');return f.outerHTML}""")
        (out/(name+'.svg')).write_text(svg,encoding='utf-8')
        locator.screenshot(path=str(out/(name+'.png')))
        names.append(name)
    q=page.locator
    for i in range(17):
        q('.stage select').select_option(str(i))
        if i==0:
            q('.drawing button').first.click()
            save(q('.drawing svg'),'GX01-00')
            q('.drawing button').last.click()
        save(q('.drawing svg'),f'GX01-{i+1:02}')
        save(q('.overview svg'),f'GX04-{i+1:02}')
    for i,btn in enumerate(q('.joints button').all()):
        btn.click()
        save(q('.joints svg'),f'GX02-{i+1:02}')
    for i,img in enumerate(q('.diag svg').all()):
        save(img,f'GX03-{i+1:02}')
    b.close()
(out/'index.html').write_text('<!doctype html><meta charset=utf-8><title>APEL GX Rev 1</title><h1>GX · Rev 1 · Not to scale</h1>'+''.join(f'<figure style="display:inline-block"><img width="340" src="{n}.svg"><figcaption>{n} · <a href="{n}.png">PNG</a></figcaption></figure>' for n in names),encoding='utf-8')
manifest=json.loads((root/'illustrations/practical/manifest.json').read_text())
manifest['frames']=names
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
print(len(names),'pairs')
