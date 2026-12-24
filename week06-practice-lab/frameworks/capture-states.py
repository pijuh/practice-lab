"""Real page states for the React answers in Practice Lab 6.
For each lesson's own react-receipt app (React #8, #9, #10 folders), this starts the Vite dev server on port 5173,
opens the lesson's check.html page in real Chromium (Playwright), does the clicks a viewer sees, and records
#root's HTML, the tab title, the address and the Console after every step. One JSON line per answer.
usage: python3 capture-states.py <scripts/frameworks-explained folder>  (each app needs npm install first)"""
import json, os, signal, subprocess, sys, time, urllib.request
from playwright.sync_api import sync_playwright
APPS = sys.argv[1]
def free():
    for _ in range(60):
        try: urllib.request.urlopen("http://localhost:5173/", timeout=1); time.sleep(1)
        except Exception: return
    raise SystemExit("port 5173 busy")
def start(app):
    free()
    p = subprocess.Popen(["npx", "vite", "--port", "5173", "--strictPort"], cwd=os.path.join(APPS, app, "code", "react-receipt"),
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    for _ in range(30):
        try: urllib.request.urlopen("http://localhost:5173/check.html", timeout=1); return p
        except Exception: time.sleep(0.5)
    raise SystemExit("vite did not start")
def run(b, name, path, actions=()):
    pg = b.new_page(); msgs = []
    pg.on("console", lambda m: msgs.append({"level": m.type, "text": m.text}) if "[vite]" not in m.text and "React DevTools" not in m.text else None)
    pg.goto("http://localhost:5173" + path); pg.wait_for_timeout(1000)
    snap = lambda step: {"step": step, "html": pg.inner_html("#root"), "title": pg.title(), "url": pg.url, "console": list(msgs)}
    states = [snap("start")]
    for a in actions:
        if "link" in a: pg.get_by_role("link", name=a["link"], exact=True).click()
        if "click" in a: pg.get_by_role("button", name=a["click"], exact=True).click()
        pg.wait_for_timeout(600); states.append(snap(("link " + a["link"]) if "link" in a else "click " + a["click"]))
    print(json.dumps({"name": name, "path": path, "states": states}), flush=True); pg.close()
with sync_playwright() as p:
    b = p.chromium.launch(); print(json.dumps({"browser": "Chromium " + b.version}), flush=True)
    for app, name, path, actions in [
        ("ep10-react-context", "currency", "/check.html#currency", []),
        ("ep11-react-router", "about", "/check.html#solution", [{"link": "Back to the menu"}, {"link": "About"}]),
        ("ep12-react-tailwind", "navlink", "/check.html#solution", [{"link": "Order"}, {"link": "Home"}]),
    ]:
        s = start(app); run(b, name, path, actions); os.killpg(s.pid, signal.SIGTERM); s.wait()
    b.close()
