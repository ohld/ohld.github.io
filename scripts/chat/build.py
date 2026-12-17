#!/usr/bin/env python3
"""content/chat/questions.json + mcp.html -> public/ru/chat/ (index, q/<slug>/, llms.txt), public/mcp/ and the README chat block.

Stdlib only; runs first in `npm run build`. The HTML output is gitignored; og.png cards are committed assets
(render them with scripts/chat/og.py). Fails on bad data, a missing og.png or a stale README block
(`--readme` rewrites the block). Sitemap entries come from scripts/chat/pages.mjs.
"""
import html, json, pathlib, re, sys

BASE = "https://okhlopkov.com/ru/chat/"
CHAT, MCP, CHAN = "https://t.me/ohld_chat", "https://mcp.okhlopkov.com", "https://t.me/danokhlopkov"
CHAT_JOIN = "https://t.me/+31ks9Iv9HbpkNDQy"  # tagged invite link (okhlopkov.com, join requests) for "join the chat" CTAs
SITE = "https://okhlopkov.com"
ABOUT = SITE + "/about/"
DAN = {"@type": "Person", "@id": ABOUT + "#person", "name": "Даниил Охлопков", "alternateName": "Дэн Охлопков", "url": ABOUT, "sameAs": [CHAN]}
CHANNEL = "https://t.me/+klIZiMe4w30zZTgy"  # ref invite from okhlopkov.com src/site.ts TELEGRAM_CHANNEL_URL
MCP_URL = MCP + "/mcp"
MCP_PROMPT = f"Подключи мне этот MCP: {SITE}/mcp/"  # the agent reads /mcp/ for the rest
REPO = pathlib.Path(__file__).resolve().parents[2]
SRC, PUBLIC = REPO / "content" / "chat", REPO / "public"
OUT = PUBLIC / "ru" / "chat"
PHOTO_JS = "/assets/chat/photo.js"


def site_analytics():
    """Same CSP + Ahrefs/GA4/Metrika bootstrap the SPA shell (index.html) uses, so numbers stay comparable."""
    shell = (REPO / "index.html").read_text()
    csp = re.search(r'<meta http-equiv="Content-Security-Policy"[^>]*>', shell)
    ahrefs = re.search(r'<script src="https://analytics\.ahrefs\.com[^>]*></script>', shell)
    blocks = re.findall(r"<script>[\s\S]*?</script>", shell)
    init = [b for b in blocks if 'ym(46266270, "init"' in b]
    hit = [b for b in blocks if "__INITIAL_GA_PAGE_VIEW_SENT__" in b]
    assert csp and ahrefs and len(init) == 1 and len(hit) == 1, "index.html analytics snippet changed; update site_analytics()"
    return "\n".join([csp[0], ahrefs[0], init[0], hit[0], GOALS])


# Click goals for Metrika (reachGoal) and GA4 (event). Elements opt in with data-goal; params: page_path, slug, label.
GOALS = """<script>document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-goal]');if(!t)return;
var p={page_path:location.pathname,slug:t.dataset.slug||document.body.dataset.slug||'',label:t.dataset.label||''};
window.ym&&ym(46266270,'reachGoal',t.dataset.goal,p);window.gtag&&gtag('event',t.dataset.goal,p)},true)</script>"""
MONTHS = "января февраля марта апреля мая июня июля августа сентября октября ноября декабря".split()
e = html.escape


def ru_date(iso):
    y, m, d = map(int, iso.split("-"))
    return f"{d} {MONTHS[m - 1]} {y}"


def inline(s):
    s = e(s, quote=False)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    return re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+)\)", r'<a href="\2">\1</a>', s)


def md(text):  # ponytail: only ## headings, "- " lists and paragraphs; swap for a real parser if body_md grows
    out, ul = [], False
    for line in text.strip().splitlines() + [""]:
        if line.startswith("- "):
            out.append(("" if ul else "<ul>") + f"<li>{inline(line[2:])}</li>")
            ul = True
            continue
        if ul:
            out.append("</ul>")
            ul = False
        if line.startswith("## "):
            out.append(f"<h2>{inline(line[3:])}</h2>")
        elif line.strip():
            out.append(f"<p>{inline(line)}</p>")
    return "\n".join(out)


def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False).replace("</", "<\\/") + "</script>"


def ctas():
    return (f'<div class="ctas"><a class="btn" href="{CHAT_JOIN}" data-goal="chat_join">Вступить в чат →</a>'
            f'<a class="btn ghost" href="{CHANNEL}" data-goal="channel_subscribe">Подписаться на канал</a></div>')


def mcp_box():
    return f"""<section class="box"><h2>Спроси у нашего AI</h2>
  <p>Отправь эту строку своему агенту: он подключит MCP чата, и ответы соберутся из свежих обсуждений.</p>
  <p><code id="mcp-prompt">{e(MCP_PROMPT)}</code></p>
  <div class="ctas"><button class="btn ghost" type="button" data-copy data-goal="mcp_prompt_copy">Скопировать</button><a class="small mono" href="/mcp/">Как это работает ↗</a></div>
 </section>
<script>document.querySelector('[data-copy]').onclick=function(){{var b=this,t=document.getElementById('mcp-prompt'),ok=function(){{b.textContent='Скопировано — вставь агенту';setTimeout(function(){{b.textContent='Скопировать'}},2500)}},fb=function(){{var r=document.createRange(),s=getSelection();r.selectNodeContents(t);s.removeAllRanges();s.addRange(r);try{{document.execCommand('copy')&&ok()}}catch(x){{}}}};navigator.clipboard&&isSecureContext?navigator.clipboard.writeText(t.textContent).then(ok,fb):fb()}}</script>"""


CSS = """:root{--k:#02060f;--d:#0a2350;--m:#1d57b8;--l:#58a8f5;--w:#d9f1ff;--ink:#e6f3ff;--ice:#9fdcff;--dim:#8ea6bf;--line:rgba(170,215,255,.16);--red:#ff1f2d;--stamp:#ff9a2e;--r:14px;
--mono:ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace;--sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,"Helvetica Neue",Arial,sans-serif}
*{box-sizing:border-box}html{background:var(--k);color-scheme:dark;-webkit-text-size-adjust:100%}
body{margin:0;color:var(--ink);font:17px/1.6 var(--sans);-webkit-font-smoothing:antialiased}
a{color:inherit}::selection{background:var(--ice);color:var(--k)}
.photo{position:relative;overflow:hidden;touch-action:manipulation;cursor:crosshair}
.photo canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;display:block}
.photo::after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(2,6,15,.26) 0 1px,transparent 1px 3px),radial-gradient(120% 90% at 50% 60%,transparent 55%,rgba(2,6,15,.7))}
.osd{position:absolute;z-index:2;margin:0;font:12px/1.2 var(--mono);letter-spacing:.08em;pointer-events:none;text-shadow:1px 0 0 rgba(255,40,120,.55),-1px 0 0 rgba(60,220,255,.55)}
.osd.tl{left:16px;top:calc(12px + env(safe-area-inset-top))}
.osd.br{right:16px;bottom:12px;color:var(--stamp);font-size:14px;text-shadow:0 0 2px #000,1px 1px 0 #000,0 0 8px rgba(255,120,20,.6)}
.you{position:absolute;z-index:3;left:0;top:0;display:block;-webkit-tap-highlight-color:transparent}
.you svg{position:absolute;left:0;top:0;width:10px;height:10px;overflow:visible;filter:drop-shadow(0 2px 0 rgba(2,6,15,.55))}
.you:focus-visible{outline:2px dashed var(--w);outline-offset:6px}
.ring{fill:none;stroke:var(--red);stroke-linecap:round}.arrow{fill:var(--red)}
.say{position:absolute;z-index:4;max-width:min(270px,calc(100% - 16px));background:var(--w);color:var(--k);font:600 14px/1.3 var(--sans);padding:9px 11px 8px;border-radius:10px;text-decoration:none;box-shadow:3px 3px 0 var(--k);animation:pop .16s ease-out;-webkit-tap-highlight-color:transparent}
.say i{font:600 13px/1 var(--mono);font-style:normal;color:var(--m);margin-left:5px}
.say:hover span,.say:active span{text-decoration:underline;text-decoration-color:var(--m);text-underline-offset:3px}
.say::after{content:"";position:absolute;left:var(--tx,50%);top:100%;margin-left:-5px;border:6px solid transparent;border-top-color:var(--w);border-bottom:0}
.say.dn::after{top:auto;bottom:100%;border:6px solid transparent;border-bottom-color:var(--w);border-top:0}
@keyframes pop{from{transform:scale(.9);opacity:0}}
.flash{position:absolute;inset:0;z-index:5;background:#fff;pointer-events:none;animation:fl .7s ease-out forwards}@keyframes fl{to{opacity:0}}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:16px 26px;border-radius:var(--r);text-decoration:none;font:600 16px/1 var(--sans);color:#03101f;background:linear-gradient(180deg,#eef9ff,#a9dcff);box-shadow:0 0 0 1px rgba(255,255,255,.5) inset,0 8px 30px rgba(120,200,255,.3);-webkit-tap-highlight-color:transparent}
.btn:active{transform:translateY(1px)}
.btn.ghost{background:transparent;color:var(--ink);border:1px solid var(--line);box-shadow:none;cursor:pointer}
.ctas{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.small{color:var(--ice);text-underline-offset:4px;padding:8px 4px}
code{font:.86em var(--mono);background:rgba(150,200,255,.1);padding:1px 5px;border-radius:5px;word-break:break-all}
.box{margin-top:44px;padding:22px 20px;border:1px solid var(--line);border-radius:var(--r);background:linear-gradient(180deg,rgba(150,200,255,.07),rgba(150,200,255,.02))}
.box h2{margin:0 0 8px;font:650 21px/1.2 var(--sans);letter-spacing:-.02em}.box p{margin:0 0 18px;color:#c8d9ea}
@media(max-width:759px){.ctas .btn{width:100%}}
a:focus-visible{outline:2px solid var(--ice);outline-offset:3px}
.mono{font-family:var(--mono);font-size:13px;letter-spacing:.02em;color:var(--dim)}
.list{list-style:none;margin:0;padding:0;border-bottom:1px solid var(--line)}
.list li{border-top:1px solid var(--line)}
.list a{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:15px 0;text-decoration:none;font-weight:600;font-size:17px;line-height:1.35}
.list a:hover{color:var(--ice)}.list time{flex:none;font:12px/1 var(--mono);color:var(--dim)}
.links{display:flex;flex-wrap:wrap;gap:6px 22px;font-size:14px}.links a{color:var(--ice);text-underline-offset:4px;text-decoration-color:var(--m)}
@media(prefers-reduced-motion:reduce){.flash{display:none}.say{animation:none}}
"""

HOME_CSS = """.hero{height:100vh;height:100svh;display:grid;grid-template-rows:1fr auto}
.cap{padding:18px 20px calc(20px + env(safe-area-inset-bottom));border-top:1px solid var(--d);display:grid;gap:16px}
h1{margin:0;font:700 30px/1.02 var(--sans);letter-spacing:-.035em;color:#f4faff;text-shadow:-1px 0 rgba(255,60,140,.42),1px 0 rgba(60,220,255,.5)}

main{padding:56px 20px 0;max-width:760px;margin:0 auto}
.list a{padding-bottom:6px}.list p{margin:0 0 16px;font-size:15px;line-height:1.5;color:#b9cde0}
h2{margin:0 0 18px;font:680 26px/1.1 var(--sans);letter-spacing:-.03em}
.about{margin:36px 0 0;color:#c8d9ea;max-width:620px}.about p{margin:0 0 12px}
footer{max-width:760px;margin:56px auto 0;padding:22px 20px 40px;border-top:1px solid var(--line)}
@media(min-width:760px){
.cap{padding:26px 40px 30px;gap:20px}
h1{font-size:44px}
.osd.tl{left:40px;top:22px}.osd.br{right:40px;bottom:20px;font-size:16px}
main{padding-top:88px}h2{font-size:34px}.list a{font-size:19px;padding:18px 0 8px}.list p{margin-bottom:18px}
}"""

Q_CSS = """.photo.strip{height:132px;border-bottom:1px solid var(--d)}.strip .arrow{display:none}
article,footer{max-width:700px;margin:0 auto;padding:0 20px}
a.osd.tl{pointer-events:auto;color:var(--ink);text-decoration:none}a.osd.tl:hover{color:var(--ice)}
h1{margin:18px 0 10px;font:700 32px/1.08 var(--sans);letter-spacing:-.035em;color:#f4faff;text-shadow:-1px 0 rgba(255,60,140,.3),1px 0 rgba(60,220,255,.35)}
.answer{margin:0;font-size:20px;line-height:1.5;color:#f0f7ff}
.fresh{margin:16px 0 0}
.body{margin-top:34px;color:#cfdeec}
.body h2,.more h2{margin:34px 0 10px;font:650 22px/1.2 var(--sans);letter-spacing:-.02em;color:var(--ink)}
.body p{margin:0 0 14px}.body ul{margin:0;padding:0;list-style:none}
.body li{position:relative;padding:0 0 12px 20px}.body li::before{content:"";position:absolute;left:2px;top:.62em;width:7px;height:7px;background:var(--l)}
.body b{color:var(--ink)}.body a{color:var(--ice);text-underline-offset:3px}
.more{margin-top:44px}
.srcs{margin:0;padding:0;list-style:none;font-size:14px}.srcs li{padding:6px 0;border-top:1px solid var(--line)}
.srcs a{color:var(--ice);text-underline-offset:3px;word-break:break-all}

footer{margin-top:48px;padding-top:22px;padding-bottom:40px;border-top:1px solid var(--line)}
@media(min-width:760px){.photo.strip{height:168px}h1{font-size:46px;margin-top:26px}.answer{font-size:22px}.box{padding:30px}}"""


def mark(label):
    return (f'<a class="you" href="{CHAT_JOIN}" data-goal="chat_join" data-label="photo" aria-label="{e(label)}"><svg aria-hidden="true">'
            '<path class="ring"/><path class="arrow"/></svg></a>')


def page(title, desc, url, css, body, extra_head="", og_type="website", og_image="", slug=""):
    return f"""<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="ru" href="{url}"><link rel="alternate" hreflang="x-default" href="{url}">
<link rel="alternate" type="text/markdown" href="{url.removeprefix(SITE).rstrip("/")}.md">
<meta property="og:type" content="{og_type}"><meta property="og:locale" content="ru_RU">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}">{f'<meta property="og:image" content="{og_image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">' if og_image else ""}
<meta name="theme-color" content="#02060f">
<style>{CSS}{css}</style>
{extra_head}
{ANALYTICS}
</head>
<body data-slug="{slug}">
{body}
</body>
</html>
"""


# Answer-page rules (content/chat/STYLE.md): banned page text and link labels that only hold a source link.
BANNED = ("Спросили в чате", "Источники в чате", "Собрал и проверил", "Опубликовано", "свежее обсуждение")  # template text, body excluded
LABEL_LINK = re.compile(r"— (?:разбор|уточнение)\b|по уточнению в чате|\[(?:разбор|уточнение|ответ|мнение|отзывы?|реплика|сообщение|опыт|пост(?: OpenAI)?|ссылка(?: из чата)?|там же|пример|приём|описание(?: задачи)?|сомнение|новость|анонс|совет|скрин|ветка|тест|случай|находка|рецепт|сетап|наблюдение|подтверждение|сравнение|рассказ|детали|вопрос|возражение|инструкция|харнесс|источник|подробнее|тред|обсуждение)\]\(", re.I)


REQUIRED = ("slug", "question", "h1", "short_answer", "body_md", "published", "updated", "sources", "official", "related")


def build():
    files = {}
    qs = json.loads((SRC / "questions.json").read_text())
    for q in qs:
        missing = [k for k in REQUIRED if not q.get(k) and k not in ("official", "related")]
        assert not missing, f"{q.get('slug')}: missing {missing}"
        assert re.fullmatch(r"[a-z0-9-]+", q["slug"]), f"bad slug {q['slug']}"
        for k in ("published", "updated"):
            assert re.fullmatch(r"\d{4}-\d{2}-\d{2}", q[k]), f"{q['slug']}: {k} must be YYYY-MM-DD"
        assert q["published"] <= q["updated"], f"{q['slug']}: updated before published"
        label = LABEL_LINK.search(q["body_md"])
        assert not label, f"{q['slug']}: {label[0]!r} only holds a source link; link 2-4 words of the fact instead (content/chat/STYLE.md)"
    assert len({q["slug"] for q in qs}) == len(qs), "duplicate slug"
    no_og = [p for p in [OUT, PUBLIC / "mcp"] + [OUT / "q" / q["slug"] for q in qs] if not (p / "og.png").exists()]
    assert not no_og, "missing og.png (run python3 scripts/chat/og.py after build.py and commit the PNGs): " + ", ".join(str(p.relative_to(REPO)) for p in no_og)
    by = {q["slug"]: q for q in qs}
    for q in qs:
        assert all(r in by for r in q["related"]), q["slug"]
    # A merged or renamed slug redirects via content/articles/legacy-redirects.json (stub written by scripts/prerender.mjs).
    for r in json.loads((REPO / "content" / "articles" / "legacy-redirects.json").read_text()):
        old, new = (re.fullmatch(r"/ru/chat/q/([a-z0-9-]+)/", r[k]) for k in ("from", "to"))
        assert not old or (new and new[1] in by and old[1] not in by), f"redirect {r['from']} -> {r['to']}: target must be a live question, source a removed slug"
    # home order = file order
    url = lambda q: f"{BASE}q/{q['slug']}/"
    latest = max(q["updated"] for q in qs)

    org = {"@type": "Organization", "@id": BASE + "#org", "name": "@ohld_chat", "alternateName": "Чат практиков AI-агентов",
           "url": BASE, "description": "Русскоязычный чат практиков AI-агентов: Claude Code, Codex, Cursor, MCP.",
           "founder": {"@id": DAN["@id"]}, "sameAs": [CHAT, CHAN]}

    # home
    bubbles = json.dumps([[q["question"], f"q/{q['slug']}/"] for q in qs], ensure_ascii=False).replace("</", "<\\/")
    # The short answer sits under each title: the hub itself answers every question (what search and AI answers quote).
    items = "\n".join(f'<li><a href="q/{q["slug"]}/"><span>{e(q["h1"])}</span><time datetime="{q["updated"]}">{q["updated"][8:]}.{q["updated"][5:7]}</time></a>'
                      f'<p>{e(q["short_answer"])}</p></li>' for q in qs)
    home_ld = ld({"@context": "https://schema.org", "@graph": [org, DAN,
        {"@type": "WebSite", "@id": BASE + "#site", "url": BASE, "name": "@ohld_chat", "inLanguage": "ru", "publisher": {"@id": BASE + "#org"}},
        {"@type": "ItemList", "name": "Что спрашивают в чате", "dateModified": latest, "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "url": url(q), "name": q["h1"]} for i, q in enumerate(qs)]}]})
    home = f"""<section class="hero">
 <div class="photo" id="photo">
  <canvas role="img" aria-label="Пиксельное общее фото чата: 1499 человек и одно пустое место, обведённое красным"></canvas>
  <p class="osd br"></p>
  {mark("Пустое место на фото — вступить в чат")}
 </div>
 <div class="cap">
  <h1>Чат практиков<br>AI-агентов</h1>
  {ctas()}
 </div>
</section>
<main>
 <h2 id="questions">Что спрашивают в чате</h2>
 <ol class="list">
{items}
 </ol>
 <p class="links" style="margin:18px 0 0"><a href="kto-v-chate/">Кто в чате: модели, агенты и цели участников →</a></p>
 <div class="about">
  <p>@ohld_chat — Telegram-чат 1500 практиков AI-агентов. Каждый день: Claude Code, Codex, Cursor, MCP — что работает, что сломалось, на что уходят лимиты. Ведёт Дэн Охлопков.</p>
  {ctas()}
 </div>
 {mcp_box()}
</main>
<footer class="links mono"><a href="/">okhlopkov.com</a><a href="{CHAT_JOIN}" data-goal="chat_join" data-label="footer">@ohld_chat</a><a href="{CHANNEL}" data-goal="channel_subscribe" data-label="footer">канал @danokhlopkov</a><a href="/mcp/">MCP чата</a><a href="/ru/chat/llms.txt">llms.txt</a></footer>
<script>window.QS={bubbles}</script><script src="{PHOTO_JS}" defer></script>"""
    files[OUT / "index.html"] = (page("@ohld_chat — чат практиков AI-агентов: Claude Code, Codex, MCP",
        "Telegram-чат 1500 практиков AI-агентов: Claude Code, Codex, Cursor, MCP. Вопросы участников и короткие ответы по их опыту.",
        BASE, HOME_CSS, home, home_ld, og_image=BASE + "og.png", slug="chat"))

    # question pages
    for q in qs:
        rel = [by[s] for s in q["related"]]
        qld = ld({"@context": "https://schema.org", "@graph": [
            {"@type": "Article", "headline": q["h1"], "description": q["short_answer"], "inLanguage": "ru",
             "datePublished": q["published"], "dateModified": q["updated"], "author": DAN, "publisher": {"@id": BASE + "#org"},
             "image": url(q) + "og.png", "mainEntityOfPage": url(q), "isPartOf": {"@id": BASE + "#site"},
             "citation": [s["url"] for s in q["sources"]] + [o["url"] for o in q["official"]]},
            {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Чат @ohld_chat", "item": BASE},
                {"@type": "ListItem", "position": 2, "name": q["h1"], "item": url(q)}]}]})
        offs = "\n".join(f'<li><a href="{o["url"]}">{e(o["label"])}</a></li>' for o in q["official"])
        offs = f'<section class="more"><h2>Официальные источники</h2><ul class="srcs">{offs}</ul></section>' if offs else ""
        related = "\n".join(f'<li><a href="../{r["slug"]}/"><span>{e(r["h1"])}</span></a></li>' for r in rel)
        body = f"""<header class="photo strip">
 <canvas role="img" aria-label="Фрагмент пиксельного общего фото чата"></canvas>
 <a class="osd tl" href="../../">OHLD чат</a>
 {mark("Пустое место — вступить в чат")}
</header>
<article>
 <h1>{e(q["h1"])}</h1>
 <p class="answer">{e(q["short_answer"])}</p>
 <p class="fresh mono">Обновлено <time datetime="{q["updated"]}">{ru_date(q["updated"])}</time></p>
 <div class="body">
{md(q["body_md"])}
 </div>
{offs}
 <section class="more"><h2>Похожие вопросы</h2><ul class="list">
{related}
 </ul></section>
 {mcp_box()}
 <section class="box"><h2>Обсудить с людьми</h2>
  <p>@ohld_chat — Telegram-чат 1500 практиков AI-агентов.</p>
  {ctas()}
 </section>
</article>
<footer class="links mono"><a href="../../">Все вопросы</a><a href="/mcp/">MCP чата</a><a href="{CHANNEL}" data-goal="channel_subscribe" data-label="footer">канал @danokhlopkov</a><a href="/ru/chat/llms.txt">llms.txt</a></footer>
<script src="{PHOTO_JS}" defer></script>"""
        assert len(q["h1"]) <= 65, f"{q['slug']}: h1 is the title, keep it <= 65 chars"
        title = q["h1"] if len(q["h1"]) > 52 else f"{q['h1']} — @ohld_chat"
        files[OUT / "q" / q["slug"] / "index.html"] = (page(title, q["short_answer"][:155].rsplit(" ", 1)[0] + "…",
                            url(q), Q_CSS, body, qld, "article", url(q) + "og.png", q["slug"]))

    for p, text in files.items():
        tpl = re.sub(r'<div class="body">[\s\S]*?\n </div>', "", text)
        hit = [b for b in BANNED if b in tpl]
        assert not hit, f"{p.relative_to(REPO)}: banned answer-page text {hit} (content/chat/STYLE.md)"

    files[OUT / "llms.txt"] = (f"# @ohld_chat — чат практиков AI-агентов\n\n> Русскоязычный Telegram-чат 1500 практиков AI-агентов: Claude Code, Codex, Cursor, MCP. "
        f"Ответы — опыт участников со ссылками на сообщения чата; собрал и проверил Дэн Охлопков, текст подготовлен с помощью ИИ. Чат: {CHAT}. MCP с опытом чата: {MCP_URL}. Автор: Дэн Охлопков, {CHAN}.\n\n## Вопросы\n\n"
        + "".join(f"- [{q['h1']}]({url(q)}): {q['short_answer']} (обновлено {q['updated']})\n" for q in qs))

    mcp = (SRC / "mcp.html").read_text()
    upd = re.search(r'<time class="upd" datetime="(\d{4}-\d{2}-\d{2})"></time>', mcp)  # sitemap lastmod reads the same date (pages.mjs)
    assert mcp.count("<!--analytics-->") == mcp.count("<!--questions-->") == 1 and upd, \
        "mcp.html needs one <!--analytics-->, one <!--questions--> and an empty <time class=\"upd\" datetime=\"YYYY-MM-DD\">"
    links = "".join(f'<li><a href="/ru/chat/q/{q["slug"]}/">{e(q["h1"])}</a></li>' for q in qs[:6])
    mcp = mcp.replace(upd[0], f'<time class="upd" datetime="{upd[1]}">{ru_date(upd[1])}</time>')
    mcp = mcp.replace("<!--questions-->", f'<ul class="tools">{links}<li><a href="/ru/chat/">Все вопросы чата →</a></li></ul>')
    files[PUBLIC / "mcp" / "index.html"] = mcp.replace("<!--analytics-->", ANALYTICS)
    return files


KTO_NOTES = {  # extra context under a chart; key = question id in content/chat/kto-v-chate.json
    "ai_models": "Отдельный вопрос про LLM появился в декабре 2026. Для ответов до этого провайдер выведен из инструментов (Claude Code → Anthropic, Codex или ChatGPT → OpenAI), так что это нижняя оценка.",
    "ai_agents_kinds": "Харнесс — сам агент: Claude Code, Codex, Cursor, Hermes. Приложение — то, что запускает агентов или чат: Orca, T3Code, ChatGPT, Perplexity.",
    "found_via": "До декабря 2026 здесь был свободный ответ, его разложили по категориям по ключевым словам, так что цифры примерные.",
}
KTO_ORDER = ["ai_models"]  # shown first, then the rest in file order
KTO_VENDORS = [("ai_models", ["anthropic", "openai", "google"])]
KTO_TRENDS = KTO_VENDORS + [("ai_agents", ["claude_code", "codex", "chatgpt", "cursor", "hermes_agent", "perplexity"]),
              ("intent", ["read", "use_cases", "learn_ai"]), ("found_via", ["friend", "habr"])]
MON = "янв фев мар апр май июн июл авг сен окт ноя дек".split()

KTO_CSS = """.lead{margin:0;font-size:20px;line-height:1.5;color:#f0f7ff}
.q{margin-top:40px}.q h2{margin:0 0 4px;font:650 22px/1.2 var(--sans);letter-spacing:-.02em}.q .mono{margin:0 0 12px}
.note{margin:12px 0 0;font-size:14px;color:var(--dim)}
.bars{list-style:none;margin:0;padding:0}
.bars li{display:grid;grid-template-columns:1fr auto;gap:5px 12px;padding:7px 0;font-size:16px;line-height:1.3}
.bars b{font:600 14px/1.3 var(--mono);color:var(--ice)}.bars b small{font-weight:400;color:var(--dim)}
.bar{grid-column:1/-1;height:8px;border-radius:4px;background:rgba(150,200,255,.08)}
.bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,var(--m),var(--l))}
.tw{overflow-x:auto;margin:0 -20px;padding:0 20px}
table{border-collapse:collapse;width:100%;min-width:480px;font-size:14px}
th,td{padding:7px 6px;text-align:right;border-top:1px solid var(--line);font-variant-numeric:tabular-nums}
th:first-child,td:first-child{text-align:left;padding-left:0}
thead th{font:12px/1.3 var(--mono);color:var(--dim);border-top:0}thead th span{display:block;color:var(--ice)}
tbody th{font:12px/1.3 var(--mono);color:var(--dim);text-align:left;padding-top:16px}
td{font-family:var(--mono)}td.lo{color:var(--dim)}
@media(min-width:760px){.lead{font-size:22px}.box{padding:30px}}"""


def plural(n, one, few, many):
    return one if n % 10 == 1 and n % 100 != 11 else few if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14 else many


def kto():
    """content/chat/kto-v-chate.json -> /ru/chat/kto-v-chate/. Aggregates only; null = fewer than minCell people, never derived.
    Refresh monthly: ohldbot scripts/join_questionnaire_report.py public-json > content/chat/kto-v-chate.json"""
    d = json.loads((SRC / "kto-v-chate.json").read_text())
    url, n = BASE + "kto-v-chate/", d["respondents"]
    qs = {q["id"]: q for q in d["questions"]}
    for q in d["questions"]:
        for o in q["options"]:
            assert (o["count"] is None) == (o["percent"] is None) and (o["count"] is None or o["count"] >= d["minCell"]), f"kto-v-chate: {q['id']}.{o['value']}"
    for m in d["months"] + d["quarters"]:
        assert re.fullmatch(r"\d{4}-(\d{2}|Q[1-4])", m["period"]) and m["respondents"] > 0, m["period"]
    period = f"с {ru_date(d['since'])} по {ru_date(d['until'])}"

    def chart(q):
        shown = sorted((o for o in q["options"] if o["count"] is not None), key=lambda o: -o["count"])
        hidden = [e(o["label"]) for o in q["options"] if o["count"] is None]
        multi = sum(o["count"] for o in shown) > q["respondents"]
        rows = "\n".join(f'<li><span>{e(o["label"])}</span><b>{o["percent"]}% <small>· {o["count"]}</small></b>'
                         f'<span class="bar"><i style="width:{o["percent"]}%"></i></span></li>' for o in shown)
        sub = f'{q["respondents"]} {plural(q["respondents"], "ответ", "ответа", "ответов")}' + (" · можно выбрать несколько вариантов" if multi else "")
        note = f'<p class="note">{KTO_NOTES[q["id"]]}</p>' if q["id"] in KTO_NOTES else ""
        rest = f'<p class="note">Меньше {d["minCell"]} человек: {", ".join(hidden)}.</p>' if hidden else ""
        return f'<section class="q"><h2>{e(q["title"])}</h2><p class="mono">{sub}</p><ul class="bars">\n{rows}\n</ul>{rest}{note}</section>'

    ordered = sorted(d["questions"], key=lambda q: KTO_ORDER.index(q["id"]) if q["id"] in KTO_ORDER else len(KTO_ORDER))
    charts = "\n".join(chart(q) for q in ordered if q["respondents"])
    pending = "" if all(q["respondents"] for q in d["questions"]) else \
        '<p class="note" style="margin-top:32px">Часть вопросов появилась недавно — их результаты будут после следующего обновления.</p>'

    def table(periods, trends, name):
        head = "".join(f'<th>{name(p["period"])}<span>{p["respondents"]}</span></th>' for p in periods)
        rows = []
        for qid, values in trends:
            labels = {o["value"]: o["label"] for o in qs[qid]["options"]}
            rows.append(f'<tr><th colspan="{len(periods) + 1}">{e(qs[qid]["title"])}</th></tr>')
            for v in values:
                cells = "".join(f'<td class="lo">&lt;{d["minCell"]}</td>' if (pc := p["questions"][qid][v]) is None
                                else f'<td style="background:rgba(88,168,245,{pc / 100 * .5:.2f})">{pc}%</td>' for p in periods)
                rows.append(f"<tr><td>{e(labels[v])}</td>{cells}</tr>")
        return f'<div class="tw"><table><thead><tr><th>период · людей</th>{head}</tr></thead><tbody>{"".join(rows)}</tbody></table></div>'

    monthly = table(d["months"], KTO_TRENDS, lambda p: MON[int(p[5:]) - 1])
    quarterly = table(d["quarters"], KTO_VENDORS, lambda p: p[5:])

    jld = ld({"@context": "https://schema.org", "@graph": [
        {"@type": "Dataset", "name": "Кто в чате @ohld_chat: анкета участников", "url": url, "inLanguage": "ru",
         "description": f"Агрегированные ответы {n} участников Telegram-чата @ohld_chat на анкету при входе: провайдеры LLM, AI-агенты, цели, откуда узнали о чате, тренды по месяцам и кварталам.",
         "temporalCoverage": f"{d['since']}/{d['until']}", "dateModified": d["generatedAt"], "creator": DAN, "isAccessibleForFree": True,
         "isPartOf": {"@id": BASE + "#site"}, "variableMeasured": [q["title"] for q in d["questions"] if q["respondents"]]},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Чат @ohld_chat", "item": BASE},
            {"@type": "ListItem", "position": 2, "name": "Кто в чате", "item": url}]}]})
    html_body = f"""<header class="photo strip">
 <canvas role="img" aria-label="Фрагмент пиксельного общего фото чата"></canvas>
 <p class="osd tl">@ohld_chat · кто в чате</p>
 {mark("Пустое место — вступить в чат")}
</header>
<nav class="crumbs mono" aria-label="Хлебные крошки"><a href="../">@ohld_chat</a> / кто в чате</nav>
<article>
 <h1>Кто в чате</h1>
 <p class="lead">Анкету при входе в <a href="{CHAT}">@ohld_chat</a> заполнили {n} {plural(n, "человек", "человека", "человек")} {period}, из них {d["partial"]} ответили только на часть вопросов — они учтены там, где ответили. Какими моделями и агентами они пользуются, зачем пришли и как узнали о чате.</p>
 <p class="fresh mono">Ответы из анкеты при входе и перепрохождения через /anketa. Показываем только суммы, без имён и свободных ответов; варианты, которые выбрали меньше {d["minCell"]} человек, скрыты. Обновлено <time datetime="{d["generatedAt"]}">{ru_date(d["generatedAt"])}</time></p>
{charts}
 {pending}
 <section class="q"><h2>По месяцам</h2><p class="mono">% от новых участников месяца — каждый месяц это разные люди</p>
 {monthly}
 <p class="note">Под месяцем — сколько человек заполнили анкету. «&lt;{d["minCell"]}» — меньше {d["minCell"]} человек, цифру не показываем.</p></section>
 <section class="q"><h2>Провайдеры LLM по кварталам</h2><p class="mono">% от новых участников квартала</p>
 {quarterly}
 <p class="note">Квартал считается по дате анкеты: Q2 — только июнь, текущий квартал ещё не закончился.</p></section>
 <section class="box"><h2>Добавь свой ответ</h2>
  <p>Вступи в чат — анкета придёт при входе. Уже в чате: перепройди её командой /anketa в чате или в <a href="https://t.me/ohldbot">@ohldbot</a>.</p>
  {ctas()}
 </section>
 <section class="box"><h2>Спроси чат через своего агента</h2>
  <p>MCP-сервер ищет по обсуждениям чата: подключи его к Claude Code, Codex или Cursor.</p>
  <div class="ctas"><a class="btn ghost" href="/mcp/">Как подключить MCP</a></div>
 </section>
</article>
<footer class="links mono"><a href="../">Все вопросы</a><a href="/mcp/">MCP чата</a><a href="{CHANNEL}" data-goal="channel_subscribe" data-label="footer">канал @danokhlopkov</a></footer>
<script src="{PHOTO_JS}" defer></script>"""
    title = f"Кто в чате @ohld_chat: модели, AI-агенты и цели {n} участников"
    desc = f"Анкета {n} участников чата практиков AI-агентов: Claude Code, Codex, ChatGPT, Cursor; зачем пришли и откуда узнали. Только агрегаты."
    return {OUT / "kto-v-chate" / "index.html": page(title, desc, url, Q_CSS + KTO_CSS, html_body, jld, og_image=url + "og.png", slug="kto-v-chate")}


def readme_block(qs):
    rows = "".join(f"- [{q['h1']}](https://okhlopkov.com/ru/chat/q/{q['slug']}/)\n" for q in qs)
    return f"<!-- chat:start -->\n<!-- Генерирует scripts/chat/build.py --readme из content/chat/questions.json -->\n{rows}<!-- chat:end -->"


def home_ts(qs):  # latest answers for the RU homepage block (src/pages/Home.tsx)
    latest = sorted(qs, key=lambda q: q["updated"], reverse=True)[:6]
    rows = [{"slug": q["slug"], "h1": q["h1"], "updated": q["updated"]} for q in latest]
    return ("// Generated by scripts/chat/build.py --readme from content/chat/questions.json. Do not edit.\n"
            f"export const latestChatQuestions = {json.dumps(rows, ensure_ascii=False, indent=2)} as const\n")


def check_readme(write):
    path = REPO / "README.md"
    text = path.read_text()
    qs = json.loads((SRC / "questions.json").read_text())
    block = readme_block(qs)
    m = re.search(r"<!-- chat:start -->[\s\S]*?<!-- chat:end -->", text)
    assert m, "README.md: missing <!-- chat:start --> / <!-- chat:end --> markers"
    ts_path, ts = REPO / "src" / "generatedChatQuestions.ts", home_ts(qs)
    if m[0] == block and ts_path.exists() and ts_path.read_text() == ts:
        return
    if not write:
        sys.exit("README.md chat block or src/generatedChatQuestions.ts is stale; run python3 scripts/chat/build.py --readme and commit both")
    path.write_text(text[:m.start()] + block + text[m.end():])
    ts_path.write_text(ts)
    print("updated README.md chat block and src/generatedChatQuestions.ts")


if __name__ == "__main__":
    ANALYTICS = site_analytics()
    try:
        files = build() | kto()
    except (AssertionError, KeyError, ValueError) as err:
        sys.exit(f"scripts/chat/build.py: {err!r}")
    check_readme("--readme" in sys.argv)
    for p, text in files.items():
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)
    print(f"✓ chat pages: wrote {len(files)} files")
