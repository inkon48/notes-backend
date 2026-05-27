from playwright.sync_api import sync_playwright


def test_example(page):
    page.goto("http://192.168.0.1/login.html")

    page.get_by_role("textbox", name="Login Password").click()

    page.get_by_role("textbox", name="Login Password").fill("inkon016")

    page.locator("#loginPwdWrap").get_by_role("img").click()

    page.get_by_role("button", name="Login").click()

    page.get_by_text("4", exact=True).click()

    page.locator(".switch").first.click()

    page.get_by_role("button", name="OK").click()


with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path="/snap/bin/chromium",
        headless=False
    )

    page = browser.new_page()

    test_example(page)

    input("Press Enter to close...")