# Answer-page style (/ru/chat/)

Read before writing or editing an answer in `content/chat/questions.json` or the page template `scripts/chat/build.py`. Rules set by Dan; never drop or soften them. `build.py` fails the build on the banned page text and on label-only source links.

Ownership: this file owns the page rules 7-11. The general answer rules 1-6 mirror the canonical list in ohld/hermes-coolify `prompts/ohld-chat/answer-style.md` (GBrain `projects/ohld-chat/answer-style-rules`); change them there first, then here, with the same numbering.

## Any answer (mirror of hermes-coolify answer-style.md)
1. Link the fact itself: 2-4 words of the claim are `[the link](url)` to the original; never a bare URL.
2. Never add words or clauses just to hold a link («— разбор», «— уточнение», «по уточнению в чате — …», `[ответ]`, `[мнение]`, `[там же]`).
   Bad: «Скачки IP между странами и регионами — разбор. Исходный случай, по уточнению в чате, — утечка реального IP — уточнение.»
   Good: «Скачки IP между странами и регионами чаще всего значат [утечку реального IP](https://t.me/ohld_chat/…).»
3. If the fact has its own page on okhlopkov.com (another `/ru/chat/q/<slug>/` page or an article), link that page, not Telegram. Use full `https://okhlopkov.com/...` URLs (`md()` links only http(s)).
4. Name an author only inside link text, e.g. `[пост Дэна](url)`.
5. No message numbers, footnotes or source lists: sources are inline. Keep every cited message in `sources` (it feeds JSON-LD `citation`, not the page).
6. Write for a smart reader outside the field: explain terms, one thought per bullet.

## Pages okhlopkov.com/ru/chat/ (owned here, built by scripts/chat/build.py)
7. No «Спросили в чате: …» header; only a small «OHLD чат» link in the corner, to `/ru/chat/`.
8. The only visible date is «Обновлено <дата>». No «Опубликовано», no «свежее обсуждение». `datePublished`/`dateModified` stay in JSON-LD and the sitemap.
9. No «Собрал и проверил Дэн Охлопков · ответ подготовлен с помощью ИИ…» line; the author stays in JSON-LD.
10. No «Источники в чате» block at the bottom.
11. MCP block titled «Спроси у нашего AI» with one copyable line: «Подключи мне этот MCP: https://okhlopkov.com/mcp/». The agent reads /mcp/ for the rest.

Facts stay exact when you rephrase around a link: numbers, dates, quotes and who said what do not change.
