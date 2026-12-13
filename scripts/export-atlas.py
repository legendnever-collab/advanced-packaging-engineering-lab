"""Assemble the teaching states after running the six individual illustration exporters."""
import base64
import csv
import hashlib
import json
import os
from pathlib import Path
import runpy
import struct
import zipfile
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright, expect

root=Path(__file__).resolve().parents[1]
dist=root/'dist'
out=dist/'Atlas'
out.mkdir(exist_ok=True)
assets=out/'figures'
assets.mkdir(exist_ok=True)
runpy.run_path(str(root/'scripts/audit-illustrations.py'))
catalog=dist/'catalog'
rows=list(csv.DictReader((catalog/'catalog.csv').open(encoding='utf-8-sig')))
external={}
for manifest in [root/'visual-library/v0/ASSET_MANIFEST.json',root/'visual-library/v1/adopted.json']:
    info=json.loads(manifest.read_text())
    for master in info if isinstance(info,list) else info['assets']:
        for state in master['states']:
            external[state['stateId']]=manifest.parent/state['svgPath']
folders={'GX':'practical-gallery','DE':'V7_DOE','DR':'V8_Decision','FA':'V6_Inspection',
         'RL':'V5_Reliability','EQ':'Equipment_Figures'}
refs={'metrology':'illustrations/metrology/manifest.json','book':'content/book/sources.ts','m1':'illustrations/m1/README.md','m2':'docs/M2_ASSETS_REFERENCES.md',
      'practical':'content/book/machineLinks.json','comparison':'content/book/comparison.ts',
      'equipment':'content/book/equipment.ts','inspection':'content/book/inspection.ts',
      'reliability':'content/book/reliability.ts','decision':'content/book/decision.ts','doe':'content/book/doe.ts'}
groups={'metrology':'측정 단면','book':'강의 단면','m1':'PCB · FC-BGA','m2':'RDL · SAP','practical':'Glass 공정',
        'comparison':'회전 지도','equipment':'장비 원리','inspection':'검사','reliability':'신뢰성',
        'decision':'Chiplet · CPO','doe':'DOE','v0':'기초 구조','v1':'Stack-up'}
sources=set()
seen={}
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=browser.new_page(offline=True,viewport={'width':1280,'height':900})
    for task in json.loads((root/'illustrations/comparison/manifest.json').read_text())['assets']:
        page.goto((dist/'Chip_to_Board.html').as_uri()+'#compare/'+task['refs'][0])
        for i,frame in enumerate(task['frames']):
            page.locator('.cm-plate .cm-switch button').nth(i).click()
            figure=page.locator('svg[data-map="'+task['id']+'"]')
            svg=figure.evaluate("""s=>{
              const f=s.cloneNode(true)
              for(const g of f.querySelectorAll('g[role=button]')){
                for(const key of ['role','tabindex','aria-pressed']) g.removeAttribute(key)
              }
              return f.outerHTML
            }""")
            (assets/(task['id']+'-'+frame+'.svg')).write_text(svg)
    renderer=browser.new_page(offline=True)
    for record in rows:
        name=record['state_id']
        src=root/record['source']
        key=Path(record['manifest']).parent.name
        if key=='illustrations':key='v0'
        target=assets/(name+'.svg')
        if key=='comparison':
            src=target
        elif src.suffix!='.svg':
            src=dist/folders[name[:2]]/target.name
        elif name in external:
            src=external[name]
        if src!=target:target.write_bytes(src.read_bytes())
        tree=ET.parse(target).getroot()
        assert tree.tag.endswith('svg') and tree.get('viewBox'),name
        title=tree.findtext('{http://www.w3.org/2000/svg}title')
        record['title']=title or record['datum_or_scope'] or name
        record['group']=groups[key]
        record['source_note']=refs.get(key,'visual-library/'+key+'/REFERENCE_REGISTER.json')
        sources.update([record['source_note'],record['manifest']])
        if record['source'].endswith('.tsx'):sources.add(record['source'])
        digest=hashlib.sha256(target.read_bytes()).hexdigest()
        record['same_as']=seen.get(digest,'')
        seen.setdefault(digest,name)
        if not record['references']:raise ValueError('Missing reference '+name)
        png=assets/(name+'.png')
        # Rasterize the same standalone SVG that is delivered, independent of app zoom.
        data=renderer.evaluate("""async svg=>{
            const image=new Image()
            image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
            await image.decode()
            const canvas=document.createElement('canvas')
            canvas.width=1920
            const {width,height}=new DOMParser().parseFromString(svg,'image/svg+xml').documentElement.viewBox.baseVal
            canvas.height=Math.round(1920*height/width)
            const ctx=canvas.getContext('2d')
            ctx.fillStyle='white'
            ctx.fillRect(0,0,canvas.width,canvas.height)
            ctx.drawImage(image,0,0,canvas.width,canvas.height)
            return canvas.toDataURL('image/png').split(',')[1]
        }""",target.read_text())
        raw=base64.b64decode(data)
        assert struct.unpack('>I',raw[16:20])[0]==1920 and len(raw)>4000,name
        png.write_bytes(raw)
    summary=f'상태 ID {len(rows)}개 중 파일 내용이 서로 다른 SVG {len(seen)}개. 동일 파일 재사용은 manifest.json의 same_as 참조. 직접 작성한 교육용 모식도이며 비축척.\n'
    (out/'audit.txt').write_text(summary+(catalog/'audit.txt').read_text())
    index=(root/'scripts/atlas.html').read_text().replace('/*CATALOG*/',json.dumps(rows,ensure_ascii=False).replace('<','\\u003c'))
    (out/'index.html').write_text(index)
    (out/'manifest.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False))
    page.goto((out/'index.html').as_uri())
    expect(page.locator('figure')).to_have_count(len(rows))
    page.locator('input').fill('CM01')
    expect(page.locator('figure')).to_have_count(3)
    page.locator('input').fill('')
    page.locator('select').select_option(label='장비 원리')
    expect(page.locator('figure')).to_have_count(10)
    page.set_viewport_size({'width':360,'height':900})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    browser.close()
sources.update(['illustrations/metrology/generate.py','illustrations/MATERIAL_PALETTE.json','visual-library/v0/DESIGN_STANDARD.md',
                'illustrations/m1/generate.py','illustrations/m2/generate.py','content/references.json'])
sources.update(str(f.relative_to(root)) for f in (root/'src/models').glob('*.ts'))
sources.update(str(f.relative_to(root)) for f in (root/'visual-library/v0/templates').rglob('*') if f.is_file())
with zipfile.ZipFile(dist/'APEL_Illustration_Atlas.zip','w',zipfile.ZIP_DEFLATED) as archive:
    for f in ['index.html','manifest.json']:archive.write(out/f,f)
    archive.write(catalog/'catalog.csv','catalog.csv')
    archive.write(out/'audit.txt','audit.txt')
    for record in rows:
        for ext in ('.svg','.png'):
            f=assets/(record['state_id']+ext)
            archive.write(f,'figures/'+f.name)
    for f in sorted(sources):archive.write(root/f,'source/'+f)
with zipfile.ZipFile(dist/'APEL_Illustration_Atlas.zip') as archive:
    assert archive.testzip() is None
print('PASS',len(rows),'illustration states,',len(seen),'distinct SVG byte sequences')
