import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

uri = (Path(__file__).resolve().parents[1]/"dist/Packaging_Lab_M4.html").as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (1440, 390, 360):
        ctx = browser.new_context(offline=True, viewport={"width":width,"height":900})
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        for part, route in [("A005-joint","joint"),("A005-bump","die")]:
            page.goto(uri+"#interposer/A005")
            page.get_by_label("Board I/O 도체").select_option(part)
            page.get_by_text("선택한 접합의 M4 공정 보기").click()
            expect(page).to_have_url(uri+"#bonding/"+route)
        for i in range(11):
            page.get_by_label("공정 단계").select_option(str(i))
            expect(page.locator("figure")).to_have_count(1 if i in (0,7) else 2)
            for img in page.locator("figure img").all():
                assert img.evaluate("x=>x.decode().then(()=>x.naturalWidth>0)")
        for i, case in enumerate(("높이 편차","계면 결함"),1):
            page.get_by_role("button",name=case,exact=True).click()
            for label in ("Coupon","검사면","측정값","가설을 약화시키는 관찰"):
                page.get_by_label(label,exact=True).select_option(index=i)
            page.get_by_text("검사 계획 확인").click()
            expect(page.get_by_role("status")).to_contain_text("모의 관찰")
            page.get_by_label("Coupon",exact=True).select_option(index=3)
            page.get_by_text("검사 계획 확인").click()
            expect(page.get_by_role("status")).to_contain_text("다시 검토")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert not errors, errors
        print("PASS M4",width,flush=True)
        ctx.close()
