# okhlopkov.com agent guide

## Start here

- Query the `default` GBrain source for `okhlopkov.com` / Personal Brand SEO context before planning site or publishing work. The canonical workflow page is `projects/personal-brand-seo/workflows/agent-operating-memory`.
- The source repository is public. Never commit credentials, private messages, analytics dumps, raw private assets, or internal strategy.
- Update an existing page before creating a new one, for articles, blog posts and chat pages alike (Dan, 2026-12-01). Before a new article, search `content/seo-articles/`, `content/blog-posts/`, `content/chat/questions.json` and the GSC/Yandex queries landing on them for the same tool, problem or intent. If a page owns it, add the new facts there, keep its slug and set its updated date. Write a new page only when nothing covers the topic.
- Keep unrelated dirty-worktree changes out of the task. Prefer a clean worktree and a `codex/*` branch.
- Agents (Claude Code, Orca bots) open a PR and merge it themselves once the CI preflight is green and the content has had an independent review (facts checked against the linked sources). Push and merge only as Dan's GitHub account `ohld`; never use a bot account from another project. Merging to `main` deploys the site.

## Chat answer pages (/ru/chat/)

Source: `content/chat/questions.json` and `content/chat/mcp.html`, built by `scripts/chat/build.py`. Before writing or editing an answer or the template, read [content/chat/STYLE.md](content/chat/STYLE.md): it owns the page rules, mirrors the general answer rules from ohld/hermes-coolify, and the build enforces its banned patterns.

Update an existing page before creating a new one (Dan, 2026-12-01). An indexed page gains from fresh facts; a new page starts from zero and competes with its sibling.
- Before adding a question, compare the topic with every page in `questions.json` (slug, question, h1) and with the GSC/Yandex queries that already land on `/ru/chat/q/*`. If a page covers the same tool, model family or problem, add the new facts there: a bullet or section in `body_md`, the new messages in `sources`, `updated` set to today, and the short answer rewritten if the facts changed. Keep the slug and URL.
- Create a new page only for a topic no page covers. Give it an evergreen slug without a version (`kitayskie-nejroseti`, not `kimi-k3-1`), so the next version updates the same page.
- Never rename or delete a published slug without a redirect. To merge or rename a page, add `{from: "/ru/chat/q/<old>/", to: "/ru/chat/q/<new>/"}` to `content/articles/legacy-redirects.json` (prerender writes the stub; `build.py` fails if the target is not a live question), then run `npm run migration:map` and fix every link to the old slug.

## Look of the site

Dan, 2026-12-25 and 2026-12-27: no design extras, and pages of one kind look the same. `scripts/design-smoke.mjs` opens every sitemap page at 320 and 390 px in the preflight and stops the merge on:

- a home card that is not a picture, a title and a date; cards of one list that differ; the same card twice;
- anything wider than the phone screen;
- all caps, badges, labels above titles; in labels and dates also numbers like 01 and words joined with `·` or `|` (titles and an author's text may have them);
- a page with no text or no styles;
- boxes, left accent borders, shadows; the code font outside code;
- a Russian heading on an English page.

Fix the page, not the check. A new exception needs Dan's word. The rest of his rules need eyes: delete text the reader can act without, say each fact once, one filled button per view.

## Prepare a RU or EN blog post for review

Use the canonical route `/ru/blog/<slug>/` or `/en/blog/<slug>/`. A React route by itself is not a published page on GitHub Pages: the build must emit `dist/<lang>/blog/<slug>/index.html`, otherwise a direct production visit can fall through to the homepage/404 shell.

Home, blog, article and topic lists, their static HTML and Markdown copies and the sitemap are automatic (`src/blog.ts`, `src/topics.ts`; the build syncs the registries and the deploy sends IndexNow the changed URLs): never list a new article by hand. Give it correct `tags`, because a topic takes an article whose whole tag equals its label or an alias in `content/topic-hubs.json`.

Write the post, then register and check it:

```sh
npm run publish:blog -- --file content/blog-posts/<name>.md
npm run check:editorial -- content/blog-posts/<name>.md
```

- `content/blog-posts/<name>.md` (route `/ru/blog/<slug>/` or `/en/blog/<slug>/`) and `content/seo-articles/<name>.md` (`/ru/articles/<slug>/`, `/en/articles/<slug>/`) are the only source of a post: public body plus frontmatter. Use an existing post as the schema example; `lang` is `ru` or `en`. A blog post may share its slug with its other-language version; an article slug must be unique.
- `publish:blog` validates the frontmatter (required fields, dates, explicit `lang`, `primaryKeyword`, `coverAlt` and the cover file when `coverImage` is set), refuses a keyword used by another Markdown URL in the same language, and regenerates `src/generatedBlogPosts.ts` (runtime bodies) and `src/generatedBlogMetadata.ts` (cards). Existing keyword conflicts must be resolved by the content owner before registering either conflicting page; backdating cannot claim ownership. Never edit the registries by hand: `npm run check:blog-registry` fails the preflight when they differ from the Markdown. Existing card-only thumbnails are preserved. Title/description length produces warnings. The command writes local registries; it does not build, commit, push or publish.
- `check:editorial` is the deterministic anti-slop gate; the preflight runs it on posts changed since `origin/main`. Errors include banned phrases from `scripts/editorial-rules.json`, bare URLs, an extra body H1 (the frontmatter title supplies the page H1), missing internal routes, fewer than two distinct internal links, no code block/table/list, and for new posts fewer than 600 words. FAQ below 600 words is an error; H2 counts and undated price/version/limit patterns warn. It does not judge voice, factual accuracy or source quality.
- `src/App.tsx` — routing. The generic `/ru/blog/:slug` and `/en/blog/:slug` renderers are enough for ordinary Markdown posts. A custom React article needs an exact route before the generic one.
- `scripts/prerender.mjs` discovers the Markdown files and emits static HTML, canonical metadata, redirects, the `.md` mirror and the sitemap entry. The HTML body is the app itself rendered by `src/entry-server.tsx` and hydrated in the browser, so a page must render without `window` or `document`; `/karta-postov-telegram/` is the one client-only page.
- `.github/workflows/preflight.yml` runs the tests and the full preflight on every pull request; `.github/workflows/deploy.yml` is the GitHub Pages release path.

For a former draft or moved page, add one canonical redirect through `content/articles/legacy-redirects.json`, regenerate `migration/url-map.csv` with `npm run migration:map`, and keep the SPA redirect in `src/App.tsx`. Do not publish under `/drafts/`.

Before merge:

```sh
npm run preflight:okhlopkov
test -f dist/ru/blog/<slug>/index.html
rg -n "/ru/blog/<slug>/" dist/sitemap.xml dist/ru/blog/<slug>/index.html
```

Also verify the homepage, language-specific blog index and post locally on mobile and desktop, plus any old URL redirect. Finish with a PR and check results, then merge it once CI is green. The deployment workflow releases the site; check the live URL afterwards.

## Updating an existing page

For review-only updates to an existing Russian Markdown page, use `npm run content-loop:inventory` and `npm run content-loop:draft`. The draft CLI accepts a private evidence handoff plus complete article Markdown, or a normalized Candidate export. By default it writes a private review artifact; `--apply` synchronizes the article and card metadata on a `codex/*` branch after checking runtime registration. It never commits, pushes, deploys or publishes to Telegram. New pages and Watch decisions remain private handoffs. See `scripts/content-loop/README.md` for the input contract, idempotency and checks. Keep handoffs, evidence records and receipts outside this public repository.
