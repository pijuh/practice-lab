"""Page states from the REAL app: start `npm run dev` first (http://localhost:5173), then run this.
Real Chromium (Playwright) loads the page, does the clicks a viewer sees, and records after every step:
the #root HTML, the tab title and the Console messages. One JSON line per run."""
import json, sys, time
from playwright.sync_api import sync_playwright
BASE = "http://localhost:5173"
def run(b, name, path, actions=(), delay_menu=0, settle=600):
    pg = b.new_page(); msgs = []
    def on_console(m):   # format %s placeholders with the real arguments, as the DevTools Console does
        if "[vite]" in m.text or "React DevTools" in m.text: return
        args = [a.json_value() for a in m.args]; text = str(args[0]) if args else m.text
        for a in args[1:]:
            text = text.replace("%s", str(a), 1) if "%s" in text else text + " " + str(a)
        msgs.append({"level": m.type, "text": text})
    pg.on("console", on_console)
    pg.on("pageerror", lambda e: msgs.append({"level": "error", "text": "Uncaught " + str(e.stack).split("\n")[0].replace("Uncaught ", "")}))
    if delay_menu:   # like DevTools network throttling: hold menu.json back so the loading state is visible
        pg.route("**/menu.json", lambda r: (time.sleep(delay_menu), r.continue_()))
    pg.goto(BASE + path)
    def snap(step):   # repeated identical messages are grouped with a count, the way DevTools groups them
        grouped = []
        for m in msgs:
            if grouped and grouped[-1]["text"] == m["text"] and grouped[-1]["level"] == m["level"]: grouped[-1]["count"] = grouped[-1].get("count", 1) + 1
            else: grouped.append(dict(m))
        html = pg.evaluate("""() => { const c = document.querySelector('#root').cloneNode(true); const live = document.querySelectorAll('#root input');
            c.querySelectorAll('input').forEach((i, k) => i.setAttribute('value', live[k].value)); return c.innerHTML; }""")
        return {"step": step, "html": html, "title": pg.title(), "console": grouped}
    states = []
    if delay_menu: pg.wait_for_selector("text=Loading menu..."); states.append(snap("loading"))
    pg.wait_for_timeout(settle); states.append(snap("start" if not delay_menu else "loaded"))
    for a in actions:
        if "click" in a: pg.get_by_role("button", name=a["click"], exact=True).click()
        if "wait" in a: pg.wait_for_timeout(a["wait"])
        if "reload" in a: pg.reload(); pg.wait_for_timeout(600)
        if "type" in a: pg.get_by_placeholder(a["type"][0]).click(); pg.keyboard.type(a["type"][1], delay=20)
        pg.wait_for_timeout(300); states.append(snap(("click " + a["click"]) if "click" in a else "reload" if "reload" in a else ("type " + "=".join(a["type"])) if "type" in a else f"after {a['wait']} ms"))
    print(json.dumps({"name": name, "path": path, "states": states})); pg.close()
with sync_playwright() as p:
    b = p.chromium.launch()
    print(json.dumps({"browser": "Chromium " + b.version}))
    run(b, "reset", "/", [{"click": "Serve a customer"}, {"click": "Serve a customer"}, {"click": "Reset"}])
    run(b, "clear", "/", [{"type": ["Customer name", "Amina"]}, {"click": "Clear"}])
    run(b, "remove", "/", [{"click": "Add Samosa"}, {"click": "Remove last"}])
    b.close()
