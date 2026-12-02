"""Tests: after opening or reloading SautiLearn, wait until the app file has loaded
(the first screen appears at once, the app itself arrives a moment later)."""
from playwright.sync_api._generated import Page
_goto, _reload = Page.goto, Page.reload
def _wait(page):
    try:
        if page.evaluate("!!document.getElementById('ldbar')"):
            page.wait_for_function("window.__appReady === true", timeout=60000)
    except Exception:
        pass
def goto(self, *a, **k):
    r = _goto(self, *a, **k); _wait(self); return r
def reload(self, *a, **k):
    r = _reload(self, *a, **k); _wait(self); return r
Page.goto, Page.reload = goto, reload
