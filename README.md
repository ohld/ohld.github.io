# okhlopkov.com

Исходники сайта [okhlopkov.com](https://okhlopkov.com) Даниила (Дэна) Охлопкова: заметки и статьи про AI-агентов, Claude Code и Codex, Telegram-ботов и аналитику данных. Telegram-канал — [@danokhlopkov](https://t.me/danokhlopkov).

## Чат @ohld_chat

[@ohld_chat](https://t.me/ohld_chat) — Telegram-чат практиков AI-агентов: Claude Code, Codex, Cursor, MCP. На странице [okhlopkov.com/ru/chat/](https://okhlopkov.com/ru/chat/) собраны вопросы из чата и короткие ответы по опыту участников. В каждом ответе есть ссылки на сообщения, из которых он собран.

<!-- chat:start -->
<!-- Генерирует scripts/chat/build.py --readme из content/chat/questions.json -->
- [Codex или Claude Code: что выбрать — опыт практиков из чата](https://okhlopkov.com/ru/chat/q/codex-vs-claude-code/)
- [DeepSeek для кода: отзывы из чата, V4.1 Flash и OpenCode Go](https://okhlopkov.com/ru/chat/q/deepseek-v4-1-flash/)
- [Kimi K3.1: отзывы о нейросети и в чём она сильна](https://okhlopkov.com/ru/chat/q/kimi-k3-1/)
- [Google Antigravity: отзывы и ошибка «not available in your location»](https://okhlopkov.com/ru/chat/q/google-antigravity/)
- [Gemini 4 Carbon, Neon и Hydrogen: какую модель для чего](https://okhlopkov.com/ru/chat/q/gemini-4/)
- [GPT-6.2 Astra и Sol: отзывы практиков](https://okhlopkov.com/ru/chat/q/gpt-6-2-astra-sol/)
- [Лимиты Codex: banked reset, сбросы и общий лимит с ChatGPT](https://okhlopkov.com/ru/chat/q/codex-limits/)
- [Скиллы Claude Code: какие советуют практики](https://okhlopkov.com/ru/chat/q/claude-code-skills/)
- [Бан в Claude: за что блокируют и помогает ли апелляция](https://okhlopkov.com/ru/chat/q/claude-ban/)
- [LangGraph или готовый харнесс: как собрать оркестр AI-агентов](https://okhlopkov.com/ru/chat/q/agent-orchestration/)
- [Память AI-агента: нужна ли и как перенести её из Codex в Claude](https://okhlopkov.com/ru/chat/q/agent-memory/)
- [Дизайн сайта нейросетью без шаблонов: модели и скиллы](https://okhlopkov.com/ru/chat/q/ai-website-design/)
- [Orca IDE: что это и зачем она, если модель у тебя одна](https://okhlopkov.com/ru/chat/q/orca-agent-ide/)
<!-- chat:end -->

## MCP чата

Через MCP-сервер ваш агент ищет ответы в опыте участников чата и даёт ссылки на сообщения. Адрес: `https://mcp.okhlopkov.com/mcp`. Вход через Telegram. Инструкции для Codex, Cursor, Claude и ChatGPT — на [okhlopkov.com/mcp/](https://okhlopkov.com/mcp/).

```sh
claude mcp add --transport http --scope user ohld https://mcp.okhlopkov.com/mcp
```

## Как устроен репозиторий

- Сайт на React + Vite. `scripts/prerender.mjs` создаёт статический HTML для каждой страницы, а также `sitemap.xml`, `llms.txt` и Markdown-копии страниц.
- Посты и статьи лежат в `content/blog-posts/` и `content/seo-articles/`. Раздел чата: данные в `content/chat/`, генератор `scripts/chat/build.py`. Генератор запускается в начале `npm run build`, а заодно обновляет список вопросов выше (`python3 scripts/chat/build.py --readme`).
- Публикация: PR в `main` → проверка `npm run preflight:okhlopkov` в GitHub Actions → после мержа `.github/workflows/deploy.yml` собирает сайт, выкладывает его на GitHub Pages и отправляет новые URL в IndexNow. Порядок работы для агентов описан в [AGENTS.md](AGENTS.md).
