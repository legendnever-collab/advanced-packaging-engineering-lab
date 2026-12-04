"""Exercise all six chapters and every diagram in the offline or served application."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
url = os.getenv("BOOK_URL", (root / "dist/Chip_to_Board.html").as_uri())
manifest = {s["id"]: s for s in json.loads((root/"illustrations/book/manifest.json").read_text())}

connectivity_script = (root/"tests/book-connectivity.mjs").read_text().split("export default ",1)[1]

def inspect_plate(page, seen):
    plate = page.locator("[data-asset]")
    asset = plate.get_attribute("data-asset")
    assert asset in manifest
    expect(plate.locator("svg title")).to_have_count(1)
    expect(page.locator(".plate-meta")).to_contain_text(manifest[asset]["datum"])
    expect(page.locator("figcaption")).not_to_be_empty()
    if manifest[asset]["paths"]:
        result=plate.locator("svg").evaluate("("+connectivity_script+")")
        assert not result["gaps"] and not result["crossings"], (asset,result)
    seen.add(asset)
    for key, name in [("board", "Board I/O"), ("die", "Die-to-Die")]:
        net = plate.locator(f'[data-net="{key}"]')
        if net.count():
            button = page.get_by_role("button",name=name,exact=True)
            button.click()
            expect(net).to_be_hidden()
            button.click()
            expect(net).to_be_visible()

def read_chapter(page, n, seen):
    expect(page).to_have_url(url+"#chapter/"+str(n))
    expect(page.locator(".chapter-index [aria-current=page]")).to_have_text(f"{n:02}")
    assert page.locator(".lecture-text section").count() >= 4
    groups = page.locator(".plate-choices button")
    for i in range(max(1, groups.count())):
        if groups.count():
            groups.nth(i).click()
        steps = page.locator(".plate-steps button")
        for j in range(max(1, steps.count())):
            if steps.count():
                steps.nth(j).click()
            inspect_plate(page,seen)
    page.get_by_role("button",name="단면 확대").click()
    assert page.locator(".book-canvas").evaluate("x=>x.scrollWidth>x.clientWidth")
    page.get_by_role("button",name="기본 배율").click()
    for button in page.locator(".book-revisit").all():
        button.click()
        expect(page.locator(".book-figure")).to_be_in_viewport()
    for details in page.locator(".lecture-text details").all():
        details.locator("summary").click()
        expect(details.locator("p").first).to_be_visible()
    links=page.locator(".book-resources > div a").evaluate_all("xs=>xs.map(x=>x.hash)")
    for dest in links:
        page.locator(f'.book-resources a[href="{dest}"]').click()
        expect(page).to_have_url(url+dest)
        expect(page.locator("main h1")).to_be_visible()
        assert "찾을 수 없습니다" not in page.locator("main h1").inner_text()
        page.go_back()
        expect(page).to_have_url(url+"#chapter/"+str(n))
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (1440,390,360):
        ctx=browser.new_context(offline=url.startswith("file:"), viewport={"width":width,"height":850},
                                is_mobile=width<600, has_touch=width<600)
        page=ctx.new_page()
        errors=[]
        page.on("pageerror",lambda ex:errors.append(str(ex)))
        page.goto(url)
        expect(page.locator(".book-cover h1")).to_be_visible()
        assert page.locator(".cover-art img").evaluate("x=>x.decode().then(()=>x.naturalWidth>0)")
        page.locator(".cover-actions a").first.click()
        seen=set()
        for n in range(1,7):
            read_chapter(page,n,seen)
            page.locator(".book-turn a").last.click()
        expect(page).to_have_url(url+"#chapter/7")
        expect(page.locator(".rl-part")).to_have_count(5)
        page.locator(".book-turn a").last.click()
        expect(page).to_have_url(url+"#chapter/8")
        expect(page.locator(".fa-lecture")).to_have_count(4)
        page.locator(".book-turn a").last.click()
        expect(page).to_have_url(url+"#chapter/9")
        expect(page.locator(".doe-lab")).to_be_visible()
        page.locator(".book-turn a").last.click()
        expect(page).to_have_url(url+"#chapter/10")
        expect(page.locator(".dr-lab")).to_be_visible()
        page.locator(".book-turn a").last.click()
        expect(page).to_have_url(url+"#contents")
        expect(page.locator(".book-contents li")).to_have_count(10)
        assert seen==set(manifest),set(manifest)-seen
        for n in range(1,7):
            page.goto(url+"#chapter/"+str(n))
            page.reload()
            expect(page.locator(".chapter-index [aria-current=page]")).to_have_text(f"{n:02}")
            page.locator(".book-turn a").first.click()
            expect(page).to_have_url(url+("#book" if n==1 else "#chapter/"+str(n-1)))
        assert not errors, errors
        print(f"PASS {width}px · 10 chapters · {len(seen)} section states · {url.split(':')[0]}",flush=True)
        ctx.close()
