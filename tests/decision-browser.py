"""Offline integration review, shared controls, incomplete records and reproducible reports."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
url=os.getenv('BOOK_URL',(root/'dist/Chip_to_Board.html').as_uri())
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 for width in [1440,390,360]:
  ctx=b.new_context(offline=url.startswith('file:'),is_mobile=width<600,has_touch=width<600,viewport={'width':width,'height':920})
  p=ctx.new_page()
  p.set_default_timeout(5500)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
  q=p.locator
  def pick(group,i):q('[aria-label="'+group+'"] button').nth(i).click()
  def fits():
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   assert q('.dr table').evaluate('x=>x.getBoundingClientRect().right<=innerWidth')
  def shot(s):
   if os.getenv('SHOTS'):p.screenshot(path=os.environ['SHOTS']+'/m8-'+str(width)+s+'.png',full_page=True)
  p.goto(url)
  q('.glass-entry a[href="#chapter/10"]').click()
  expect(q('.chapter-index [aria-current]')).to_have_text('10')
  expect(q('.dr-answer strong')).to_contain_text('A ·')
  fits()
  shot('a')
  for j in range(2):
   pick('구조',j)
   for i in range(4):
    pick('경로',i)
    svg=q('.dr-lab svg')
    expect(svg).to_have_attribute('data-frame','DR0'+str(j+1))
    assert svg.locator('rect[y="190"][width="612"]').count()==1
    assert svg.locator('rect[y="209"][width="612"]').count()==1
    if not i:
     assert svg.locator('path[stroke-width="4"],g[stroke-width="4"] path').last.get_attribute('d')==('M230 100V131' if j else 'M320 162V193H393V162')
    fits()
  pick('경로',1)
  shot('b')
  for i,text in enumerate(['A ·','A ·','B ·','A ·']):
   pick('시험 이력',i)
   expect(q('.dr-answer strong')).to_contain_text(text)
   fits()
  expect(q('.dr-results')).to_contain_text('판단 보류')
  expect(q('.dr-mode svg circle')).to_have_count(2)
  pick('검토자 선택',1)
  expect(q('.dr-plan [role=status]')).to_contain_text('재검증')
  q('.dr-plan textarea').fill('재측정 후 결정 + 기준점 2개 & 온도 확인')
  with p.expect_download() as dl:q('.dr-tools a').click()
  report=dl.value.path().read_text(encoding='utf-8-sig')
  assert all(x in report for x in ['FAU 미측정','판단 보류','B 우선','기준점 2개 & 온도 확인','열','PIC','https://'])
  pick('시험 이력',0)
  q('.dr-controls input').first.fill('-1.2')
  expect(q('.dr-delta strong')).to_contain_text('0.000 dB')
  q('.dr-controls input').first.fill('0')
  q('.dr-controls input').last.fill('5')
  expect(q('.dr-answer strong')).to_contain_text('두 후보 모두 후속')
  q('.dr-results th button').first.click()
  expect(q('.dr-lab svg')).to_have_attribute('data-frame','DR01')
  for f in q('.dr figure').all():
   f.locator('button').click()
   assert f.locator('.dr-zoom').evaluate('x=>x.scrollWidth>x.clientWidth')
   fits()
   f.locator('button').click()
  for s in q('.dr summary').all():
   s.evaluate("el=>el.scrollIntoView({block:'center'})")
   s.click()
  expect(q('.dr-refs a')).to_have_count(7)
  fits()
  q('.dr-tools button').click()
  expect(q('.dr-plan textarea')).to_have_value('')
  expect(q('.dr-answer strong')).to_contain_text('A ·')
  q('.dr-plan a[href="#chapter/8"]').click()
  expect(q('.fa-panel')).to_be_visible()
  q('.chapter-index a[href="#chapter/10"]').click()
  q('.book-turn a').first.click()
  expect(q('.doe-lab')).to_be_visible()
  p.goto(url+'#decision')
  q('a[href="#chapter/10"]').first.click()
  p.reload()
  expect(q('.dr-lab')).to_be_visible()
  assert not errors,errors
  print('PASS M8',width,'geometry, four paths, selection, missing, export and links',flush=True)
  ctx.close()
 b.close()
