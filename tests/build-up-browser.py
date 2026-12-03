"""Run with Python Playwright. CHROMIUM may point to a local Chromium binary."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

uri = (Path(__file__).resolve().parents[1] / "dist/Packaging_Lab_M4.html").as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM"), args=["--disable-gpu"])
    for width in (1440, 390, 360):
        page = browser.new_page(viewport={"width": width, "height": 900})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(uri + "#architecture")
        page.locator('main a[href="#build-up"]').click()
        for i, (kind, start, end) in enumerate([("PCB · PTH", "L1", "L4"), ("FC-BGA · Blind microvia", "S1", "S2")]):
            page.get_by_role("button", name=kind).click()
            page.get_by_label("시작층").select_option(start)
            page.get_by_label("도착층").select_option(start)
            assert "다시" in page.get_by_role("status").first.inner_text()
            page.get_by_label("도착층").select_option(end)
            assert page.locator(".via-diagram svg path").count() == 1
            for layer in (0, 1 if i else 3):
                page.locator(".via-diagram g rect").nth(layer).click()
            assert page.get_by_label("도착층").input_value() == end
        for name in ("Core","Lamination","Hole formation","Desmear","Metallization","Build-up"):
            page.get_by_role("button",name=name,exact=True).click()
            panels = page.locator(".study-pair figure img")
            assert panels.count() == 4
            assert len(set(panels.evaluate_all("(xs)=>xs.map(x=>x.src)"))) >= 2
            assert panels.evaluate_all("(xs)=>xs.every(x=>x.complete && x.naturalWidth>0)")
        for i, expected in [(1,"잔류 가설"), (2,"단절 가설"), (3,"완성품 전기 시험")]:
            for label in ("Coupon","검사 위치","시험"):
                page.get_by_label(label, exact=True).select_option(index=i)
            assert expected in page.get_by_role("status").last.inner_text()
        page.locator("textarea").fill("인접 Witness와 불량 Via의 대표성을 구분한다.")
        page.get_by_text("V0 원본 State와 근거 보기").click()
        select = page.get_by_label("V0 State")
        for option in select.locator("option").all()[1:]:
            select.select_option(option.get_attribute("value") or option.inner_text())
            assert page.locator("details img").evaluate("img=>img.decode().then(()=>img.naturalWidth>0)")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert not errors, errors
        print(f"PASS M1 · {width}px")
        page.close()
    browser.close()
