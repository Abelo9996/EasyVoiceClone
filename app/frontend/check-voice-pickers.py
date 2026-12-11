"""Check the production pickers with synthetic names and keyboard input in mobile Chrome."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import expect, sync_playwright

name = "Synthetic" * 15
voices = [{"id": str(i), "name": v, "language": "en"} for i, v in enumerate(["Studio", name])]
build = Path(__file__).resolve().parent / "build"
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(build)))
Thread(target=server.serve_forever, daemon=True).start()
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("google-chrome"))
        page = browser.new_page(viewport={"width": 320, "height": 740})
        page.route("**/api/voices", lambda route: route.fulfill(json={"voices": voices}))
        page.route("https://api.github.com/**", lambda route: route.fulfill(json={"stargazers_count": 0}))
        page.goto(f"http://127.0.0.1:{server.server_port}/")
        choice = page.get_by_role("button", name=name + " EN", exact=True)
        choice.focus()
        page.keyboard.press("Enter")
        caption = page.get_by_text("Using " + name, exact=True)
        expect(caption).to_be_visible()
        for label in [choice, caption]:
            assert label.evaluate("(e) => e.scrollWidth <= e.clientWidth")
        transform = page.get_by_role("button", name="Voice Transform")
        transform.focus()
        page.keyboard.press("Enter")
        picker = page.get_by_role("combobox", name="Target Voice", exact=True)
        expect(picker).to_be_visible()
        picker.focus()
        page.keyboard.press("End")
        expect(picker).to_have_value("1")
        assert picker.evaluate("(e) => e.getBoundingClientRect().right <= innerWidth")
        pdf = page.get_by_role("button", name="PDF Reader")
        pdf.focus()
        page.keyboard.press("Enter")
        reader_voice = page.get_by_role("combobox", name="Voice", exact=True)
        page.get_by_text("Voice", exact=True).click()
        expect(reader_voice).to_be_focused()
        # Clicking a select label opens its native menu in Chrome.
        page.keyboard.press("Escape")
        expect(reader_voice.locator("option")).to_have_count(3)
        page.keyboard.press("End")
        expect(reader_voice).to_have_value("1")
        assert reader_voice.evaluate("(e) => e.getBoundingClientRect().right <= innerWidth")
        upload = page.get_by_role("button", name="Choose a PDF file")
        upload.focus()
        expect(upload).to_be_focused()
        expect(upload).to_have_accessible_description("PDF files only")
        page.keyboard.press("Shift+Tab")
        assert not upload.evaluate("(e) => e === document.activeElement")
        page.keyboard.press("Tab")
        expect(upload).to_be_focused()
        with page.expect_file_chooser():
            page.keyboard.press("Enter")
        translation = page.get_by_role("combobox", name="Translate To")
        translation.select_option("es")
        for control in page.locator("select, input[type=range]").all():
            assert control.evaluate("(e) => e.labels.length === 1 && e.labels[0].textContent.trim()")
        browser.close()
finally:
    server.shutdown()
    server.server_close()
