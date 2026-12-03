"""Offline chapter 9 walkthrough, including the original records and both exports."""
import os,csv,io
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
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
  def pick(name,i):p.locator('[aria-label="'+name+'"] button').nth(i).click()
  def fits():assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  def download(i):
   with p.expect_download() as d:q('.doe-files a').nth(i).click()
   return d.value.path().read_text(encoding='utf-8-sig')
  q=p.locator
  p.goto(url)
  q('.glass-entry a[href="#chapter/9"]').click()
  expect(q('.chapter-index [aria-current]')).to_have_text('09')
  expect(q('.doe-effects b')).to_have_text(['-3.00','+4.00','+2.00'])
  fits()
  if os.getenv('SHOTS'):p.screenshot(path=os.environ['SHOTS']+'/m7-'+str(width)+'.png',full_page=True)
  for i,ab in enumerate(['+2.00','0.00','+5.00']):
   pick('가상 사례',i)
   expect(q('.doe-effects b').last).to_have_text(ab)
   fits()
  expect(q('.doe-effects b').first).to_have_text('0.00')
  pick('측정 응답',1)
  expect(q('.doe-effects b').first).to_have_text('-1.60')
  pick('측정 응답',2)
  expect(q('.doe-summary')).to_contain_text('66.67')
  pick('기록 상태',1)
  expect(q('.doe-summary [role=status]')).to_be_visible()
  expect(q('.doe-summary')).to_contain_text('n=5')
  expect(q('[data-frame=DE01] line')).to_have_count(0)
  pick('Lot 선택',1)
  expect(q('.doe-block-result')).to_contain_text('보류')
  pick('측정 응답',1)
  expect(q('.doe-effects b').first).to_have_text('-1.60')
  q('.doe-action').click()
  expect(q('.doe-layout')).to_contain_text('Seed 732')
  data=list(csv.DictReader(io.StringIO(download(0))))
  assert len(data)==24 and len({r['coupon'] for r in data})==24
  missing=[r for r in data if r['log_status']=='missing']
  assert len(missing)==1 and missing[0]['open_count']==''
  assert '보류' in download(1)
  pick('기록 상태',2)
  restored=list(csv.DictReader(io.StringIO(download(0))))
  assert len(restored)==24 and [r['coupon'] for r in restored if r['log_status']=='recovered']==[missing[0]['coupon']]
  assert 'AB +5.00' in download(1)
  for i in range(3):
   pick('CPO 경로',i)
   pick('Lot 선택',i)
   expect(q('[data-frame=DE02]')).to_contain_text('LOT '+str(i+1))
  for f in q('.doe figure').all():
   f.locator('button').click()
   assert f.locator('.doe-zoom').evaluate('el=>el.scrollWidth>el.clientWidth')
   fits()
   f.locator('button').click()
  for s in q('.doe summary').all():s.click()
  expect(q('.doe-runs tbody tr')).to_have_count(24)
  expect(q('.doe-refs a')).to_have_count(6)
  fits()
  q('.doe-reset').click()
  expect(q('.doe-layout')).to_contain_text('Seed 731')
  p.reload()
  expect(q('.doe-effects b')).to_have_text(['-3.00','+4.00','+2.00'])
  q('.book-turn a').first.click()
  expect(p).to_have_url(url+'#chapter/8')
  p.goto(url+'#lab')
  q('a[href="#chapter/9"]').first.click()
  expect(q('.doe-lab')).to_be_visible()
  assert not errors,errors
  print('PASS M7',width,'interactions / allocation / missing / exports / CPO / links',flush=True)
  ctx.close()
 b.close()
