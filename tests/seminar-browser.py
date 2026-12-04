"""Exercise ten lecture links, twenty readings, board calculations and TXT downloads."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
url=os.getenv('BOOK_URL',(root/'dist/Chip_to_Board.html').as_uri())
targets=[['BK01','BK02'],['BK04','BK03'],['BK08-2','BK08-3'],['BK09-SAP-3','BK09-mSAP-4'],['BK06','BK07'],['BK11-2','BK11-3']]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 for width in [1440,390,360]:
  ctx=b.new_context(offline=url.startswith('file:'),viewport={'width':width,'height':900},is_mobile=width<600,has_touch=width<600)
  p=ctx.new_page()
  p.set_default_timeout(6500)
  q=p.locator
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
  def fits():
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),p.url
   assert q('.bb').evaluate('e=>e.scrollWidth<=e.clientWidth+1'),p.url
  p.goto(url)
  q('.deep-start').click()
  for n in range(1,11):
   expect(p).to_have_url(url+f'#chapter/{n}/deep')
   expect(q('.bb-head')).to_be_in_viewport()
   expect(q('.bb')).to_have_attribute('aria-label',f'{n}장 심화 강의')
   assert q('.bb-cite a').count()>=2
   assert all(a.get_attribute('href').startswith('https://') for a in q('.bb-cite a').all())
   fits()
   if os.getenv('SHOTS') and n in (1,4,9,10):
    p.screenshot(path=os.environ['SHOTS']+f'/deep-{n}-{width}.png')
   slider=q('.bb input')
   old=q('.bb output').inner_text()
   for attr in ['min','max']:
    slider.fill(slider.get_attribute(attr))
    assert q('.bb output').inner_text()!=old,(n,attr)
    fits()
   q('.bb-ends button').click()
   expect(q('.bb output')).to_have_text(old)
   for i in range(2):
    q('.bb-toggle button').nth(i).click()
    expect(q('.bb-toggle button').nth(i)).to_have_attribute('aria-pressed','true')
    q('.bb-view').click()
    if n<7:
     expect(q('.plate-svg')).to_have_attribute('data-asset',targets[n-1][i])
     expect(q('.book-figure')).to_be_in_viewport()
    elif n==7:expect(q('#rl04' if i else '#rl02')).to_be_in_viewport()
    elif n==8:expect(q('.fa-panel output')).to_contain_text('10.00' if i else '미관찰')
    elif n==9:expect(q('.doe-effects b').first).to_have_text('0.00' if i else '-3.00')
    else:
     expect(q('.dr-lab svg')).to_have_attribute('data-frame','DR02')
     expect(q('.dr-controls input').last).to_have_value('5')
     expect(q('.dr-results')).to_contain_text('97 °C' if i else '89 °C')
    q('.bb-return').click()
    expect(q('.bb-view')).to_be_in_viewport()
    fits()
   with p.expect_download() as d:q('.bb-end a').first.click()
   note=d.value.path().read_text(encoding='utf-8-sig')
   assert all(x in note for x in [old,q('.bb h2').inner_text(),'https://',q('.bb-toggle button').last.inner_text()])
   if n<10:q('.bb-end a').last.click()
  q('.bb-end button').click()
  expect(q('.dr-plan')).to_be_in_viewport()
  p.goto(url+'#chapter/4')
  q('a.bb-link').click()
  p.reload()
  expect(q('.bb-head')).to_be_in_viewport()
  q('.bb-head a').click()
  expect(q('main h1')).to_be_in_viewport()
  assert not errors,errors
  print('PASS',width,'10 chapters / 20 cases / limits / export / reload',flush=True)
  ctx.close()
 b.close()
