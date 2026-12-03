"""Make a portable illustration pack with SVG, 1800px PNG, gallery and provenance."""
import json
import os
from html import escape
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
project = root.parents[1]
output = project / 'dist' / 'Chip_to_Board_Illustrations.zip'
output.parent.mkdir(exist_ok=True)
assets = json.loads((root / 'manifest.json').read_text())
cover = dict(id='BK00',revision='1.0',title='Exploded FC-BGA',
             datum='Die side up / exploded projection',reference='amkor',
             svg='BK00.svg',scale='Educational Example · Not to scale',paths=0)
cards = []
with ZipFile(output, 'w', ZIP_DEFLATED) as pack, sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page = browser.new_page(viewport={'width':1800, 'height':1100})
    for asset in [cover, *assets]:
        asset['png'] = 'png/' + asset['id'] + '.png'
        svg = root / asset['svg']
        pack.write(svg, svg.name)
        page.goto(svg.as_uri())
        page.locator('svg').evaluate("""el=>{
          const b=el.viewBox.baseVal;
          el.style.width='1800px'; el.style.height=1800*b.height/b.width+'px';
        }""")
        pack.writestr(asset['png'],page.locator('svg').screenshot())
        cards.append(f'<figure><img loading="lazy" src="{asset["svg"]}" alt="{escape(asset["title"])}"><figcaption>{asset["id"]} · {escape(asset["title"])} · <a href="{asset["png"]}">PNG</a></figcaption></figure>')
    browser.close()
    pack.writestr('manifest.json',json.dumps([cover,*assets],ensure_ascii=False,indent=2))
    pack.writestr('index.html','<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chip에서 Board까지 · Illustrations</title><style>body{font:16px sans-serif;background:#f4f6ef;color:#243c40}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))}figure{margin:8px;padding:8px;background:white}img{width:100%}figure:first-child img{background:#163940}</style><h1>Chip에서 Board까지</h1><p>Educational Example · Not to scale · Rev 1.0</p><main>'+''.join(cards)+'</main></html>')
    for file in ['cover.py','generate.py','README.md']:
        pack.write(root / file,file)
    pack.write(project / 'content/book/sources.ts','sources.ts')
print(output)
