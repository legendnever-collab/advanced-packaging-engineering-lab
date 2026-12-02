"""Run against the standalone review HTML with CHROMIUM set to a browser binary."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

uri = (Path(__file__).resolve().parents[1] / "dist/Packaging_Lab_M4.html").as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
    for width in (1440, 390, 360):
        ctx = browser.new_context(offline=True, viewport={"width": width, "height": 900})
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(uri+"#assembly")
        page.get_by_role("link", name="M3 · Interposer와 Glass core 비교").click()
        for asset in ["A005", "A006", "A011"]:
            page.locator(f'nav a[href="#interposer/{asset}"]').click()
            field = page.get_by_label("Board I/O 도체")
            expect(field.locator("option").nth(1)).to_have_attribute("value",asset+"-pad")
            for opt in field.locator("option").all()[1:]:
                field.select_option(opt.get_attribute("value"))
                page.wait_for_function(
                    """id=>decodeURIComponent(document.querySelector('main img').src)
                        .includes('id="'+id+'" style="fill:#ffb000')""",
                    arg=opt.get_attribute("value"), timeout=4000)
            page.get_by_label("단면", exact=True).select_option("1")
            assert page.locator("main img").evaluate("e=>e.decode().then(()=>e.naturalWidth>0)")
            page.get_by_text("도면 근거와 적용 조건").click()
            assert page.locator("details[open] a[href^=https]").count()
        page.get_by_label("A005 / A006 접합 단계 수").select_option("2 / 2")
        page.get_by_label("두 경로가 달라지는 위치와 이유").fill("Glass 아래에 별도 접합이 있다.")
        page.get_by_text("경로 확인", exact=True).click()
        expect(page.get_by_role("status")).to_contain_text("다시 확인")
        page.get_by_label("A005 / A006 접합 단계 수").select_option("3 / 2")
        page.get_by_text("경로 확인", exact=True).click()
        expect(page.get_by_role("status")).to_contain_text("일치")
        page.get_by_label("선정 근거와 판단을 뒤집을 관찰").fill("온도별 곡률로 비교한다.")
        for i in range(1,5):
            page.get_by_label("후보 구조").select_option(index=i)
            page.get_by_label("추가 측정 한 가지").select_option(index=i)
            page.get_by_text("결정 검토",exact=True).click()
            expect(page.get_by_role("status").last).to_contain_text(["통합형","재협의","재협의","충족"][i-1])
        for target in ["process/proc-tgv","process/proc-plate","lab","rdl/N1"]:
            page.locator(f'main a[href="#{target}"]').click()
            expect(page.locator("main h1")).to_be_visible()
            page.go_back()
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert not errors, errors
        print("PASS M3", width, flush=True)
        ctx.close()
