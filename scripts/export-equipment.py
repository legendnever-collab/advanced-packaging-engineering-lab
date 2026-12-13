"""Export the two teaching presets of each equipment template, with their sources."""
import json
import os
import shutil
import struct
import zipfile
from html import escape
from pathlib import Path
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
out = root / 'dist/Equipment_Figures'
out.mkdir(exist_ok=True)
manifest = json.loads((root/'illustrations/equipment/manifest.json').read_text())
frames, references = [], []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page = browser.new_page(offline=True)
    render = browser.new_page(offline=True, viewport={'width':1920,'height':1100})
    for asset in manifest['assets']:
        kind = asset['refs'][0]
        page.goto((root/'dist/Chip_to_Board.html').as_uri()+'#equipment/'+kind)
        page.locator('.machine').wait_for()
        title = page.locator('main h1').inner_text()
        references.extend([title, page.locator('.machine-equation').inner_text()])
        for a in page.locator('.machine-products a, .machine details a').all():
            references.extend([a.locator('..').text_content(), a.get_attribute('href')])
        for i,state in enumerate(asset['frames']):
            page.locator('.machine-toolbar button').nth(i).click()
            name = asset['id']+'-'+state
            caption = page.locator('.machine figcaption span').inner_text()
            svg = page.locator('.machine figure svg').evaluate('s=>s.outerHTML')
            tree = ET.fromstring(svg)
            assert tree.get('data-asset-id') == asset['id']
            assert tree.find('{http://www.w3.org/2000/svg}title') is not None
            (out/(name+'.svg')).write_text(svg)
            render.set_content('<style>body{margin:0}svg{display:block;width:1920px}</style>'+svg)
            png = render.locator('svg').screenshot(path=str(out/(name+'.png')))
            assert struct.unpack('>I',png[16:20])[0] == 1920
            frames.append((name,title,caption))
    browser.close()
assert len({f[0] for f in frames}) == 10
for path in ['illustrations/equipment/Frames.tsx','illustrations/equipment/manifest.json',
             'illustrations/MATERIAL_PALETTE.json','content/book/equipment.ts','src/models/equipment.ts']:
    target = out/'source'/path
    target.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy(root/path,target)
(out/'references.txt').write_text('\n\n'.join(references))
manifest.update(source='source/illustrations/equipment/Frames.tsx',references='references.txt',
                files=[f[0] for f in frames])
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
gallery = """<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>APEL · 공정 장비 도면</title><style>body{max-width:1300px;margin:auto;padding:24px;font:16px/1.6 system-ui;color:#163d43}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr));gap:16px}figure{margin:0;border:1px solid #afc3b9;padding:12px}img{width:100%}a{color:#076457}</style>
<h1>공정 장비와 시편 단면</h1><p>EQ01–EQ05 · Rev 1 · 비축척. 각 쌍은 같은 시편에서 기준 조건과 변경 조건을 비교합니다.</p>
<p><a href="references.txt">근거와 적용 조건</a> · <a href="manifest.json">Manifest 및 검증 상태</a> · <a href="source/illustrations/equipment/Frames.tsx">Parametric template</a></p><main>"""
for name,title,caption in frames:
    gallery += f'<figure><img src="{name}.svg" alt="{escape(caption)}"><figcaption><b>{name}</b>　{escape(caption)}<br>{escape(title)}<br><a href="{name}.svg">SVG</a> · <a href="{name}.png">1920 px PNG</a></figcaption></figure>'
(out/'index.html').write_text(gallery+'</main></html>')
with zipfile.ZipFile(root/'dist/APEL_Equipment_Figures.zip','w',zipfile.ZIP_DEFLATED) as z:
    for path in sorted(out.rglob('*')):
        if path.is_file():
            z.write(path,path.relative_to(out))
print('PASS 10 SVG and 10 PNG, 1920 px')
