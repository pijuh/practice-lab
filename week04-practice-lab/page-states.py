"""Plain-JavaScript answers and the mini build, opened in real Chromium (Playwright) with the same clicks a viewer does.
Records the page HTML (scripts removed, input values kept) after every step. One JSON line per page."""
import json, pathlib, re
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
SNAP = """() => { const c = document.body.cloneNode(true); const live = document.body.querySelectorAll('input');
  c.querySelectorAll('input').forEach((i, k) => { if (live[k].value) i.setAttribute('value', live[k].value); });
  c.querySelectorAll('script').forEach(s => s.remove()); return c.innerHTML.replace(/\\n\\s*\\n/g, '\\n').trim(); }"""
def visit(b, name, page, clicks):
    pg = b.new_page(); msgs = []
    pg.on("console", lambda m: msgs.append({"level": m.type, "text": m.text}))
    pg.goto((HERE / page).as_uri()); pg.wait_for_timeout(200)
    states = [{"step": "start", "html": pg.evaluate(SNAP)}]
    for c in clicks:
        pg.get_by_role("button", name=c, exact=True).click(); pg.wait_for_timeout(200)
        states.append({"step": "click " + c, "html": pg.evaluate(SNAP)})
    print(json.dumps({"name": name, "states": states, "console": msgs})); pg.close()
with sync_playwright() as p:
    b = p.chromium.launch()
    print(json.dumps({"browser": "Chromium " + b.version}))
    visit(b, "dom", "js-from-zero/dom-solution/index.html", [])
    visit(b, "events", "js-from-zero/events-solution/index.html", ["Add Samosa", "Clear order"])
    visit(b, "tips", "mini-build/index.html", ["20 percent", "No tip"])
    b.close()
