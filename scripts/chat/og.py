#!/usr/bin/env python3
"""Render og.png (1200x630) for /ru/chat/, every /ru/chat/q/<slug>/ and /mcp/ from the built public/ pages.

Run after build.py (needs the built HTML in public/) for a new question or when titles/answers change,
then commit the PNGs: CI does not install Playwright.
Needs `pip install playwright && playwright install chromium`.
"""
import functools, http.server, json, pathlib, threading
from playwright.sync_api import sync_playwright

REPO = pathlib.Path(__file__).resolve().parents[2]
PUBLIC = REPO / "public"


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(PUBLIC)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{srv.server_port}/"
qs = json.loads((REPO / "content" / "chat" / "questions.json").read_text())
pages = ["ru/chat/"] + [f"ru/chat/q/{q['slug']}/" for q in qs] + ["ru/chat/kto-v-chate/", "mcp/"]
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1200, "height": 630}, reduced_motion="reduce")
    ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())  # no analytics hits
    pg = ctx.new_page()
    for path in pages:
        pg.goto(base + path)
        # og card: strip + h1 + answer; /mcp/: h1 + lead + the robot in the crowd
        pg.add_style_tag(content=".send,.photo a:not(.you){display:none!important}.photo{height:330px}" if path == "mcp/" else ".fresh,.you{display:none!important}")
        pg.wait_for_timeout(400)
        pg.screenshot(path=str(PUBLIC / path / "og.png"))
    b.close()
srv.shutdown()
print("og:", len(pages))
