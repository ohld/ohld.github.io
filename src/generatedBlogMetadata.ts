interface BlogListItem {
  path: string
  title: string
  description: string
  publishedAt: string
  readingTime: string
  tags: string[]
  thumbnail?: string
}

export interface GeneratedPostMeta {
  slug: string
  title: string
  description: string
  seoTitle?: string
  seoDescription?: string
  publishedAt: string
  updatedAt: string
  lang: string
  readingTime: string
  tags: string[]
  coverImage?: string
  coverAlt?: string
  thumbnailImage?: string
}

const generatedBlogPostMeta: GeneratedPostMeta[] = [
  {
    slug: 'ai-agents-s-chego-nachat',
    title: 'AI-агенты: с чего начать в 2026 — карта материалов, Claude Code, Codex и живые кейсы',
    description: 'Маршрут по материалам Дана Охлопкова про AI-агентов: Claude Code, Codex, промпты, Obsidian, Paperclip, реальные стримы и что читать первым.',
    publishedAt: '2026-05-05',
    updatedAt: '2026-07-07',
    lang: 'ru',
    readingTime: '10 мин',
    tags: ['AI Agents', 'Claude Code', 'Codex'],
    coverImage: '/assets/blog/ai-agents-s-chego-nachat/ai-agents-playlist-meme.webp',
    coverAlt: 'Мем-картинка про плейлист AI-агентов',
  },
  {
    slug: 'ai-transformaciya-kompanii-obshchiy-kontekst-skills-gbrain',
    title: 'AI-трансформация в компании: общий контекст, skills и GBrain вместо хаоса на ноутбуках',
    description: 'Почему корпоративной AI-трансформации нужны общий контекст, обновляемые skills, GBrain/OpenBrain, TencentDB Agent Memory и роль библиотекаря контекста.',
    publishedAt: '2026-05-24',
    updatedAt: '2026-05-31',
    lang: 'ru',
    readingTime: '8 мин',
    tags: ['AI Transformation', 'GBrain', 'Skills'],
    coverImage: '/assets/blog/ai-transformaciya-kompanii-obshchiy-kontekst-skills-gbrain/company-context-cover.webp',
    coverAlt: 'Мем-обложка про общий контекст, skills, GBrain и AI-агентов',
  },
  {
    slug: 'bot-revolution',
    title: 'The Bot Revolution',
    description: 'The next step in AI tools is not one agent, but an entire team.',
    seoTitle: 'AI Agent Teams: The Bot Revolution — Daniil Okhlopkov',
    seoDescription: 'Why the next AI interface is not one chat but a team of agents: separate contexts, a Chief of Staff, group chats, and agent loops.',
    publishedAt: '2026-08-26',
    updatedAt: '2026-08-27',
    lang: 'en',
    readingTime: '7 min',
    tags: ['AI Agents', 'Grok Bot', 'Hermes Bot', 'Telegram'],
    coverImage: '/assets/drafts/bot-revolution/bot-weather-map.webp',
    coverAlt: 'The Bot Revolution — a weather map for a distributed team of AI bots',
    thumbnailImage: '/assets/drafts/bot-revolution/bot-weather-map-card.webp',
  },
  {
    slug: 'bot-revolution',
    title: 'The Bot Revolution',
    description: 'Следующая ступень эволюции AI-инструментов — не один агент, а целая команда.',
    seoTitle: 'Команда AI-агентов: The Bot Revolution — Даниил Охлопков',
    seoDescription: 'Почему следующий интерфейс для ИИ — не один чат, а команда агентов: отдельные контексты, Chief of Staff, групповые чаты и agent loops.',
    publishedAt: '2026-08-26',
    updatedAt: '2026-08-27',
    lang: 'ru',
    readingTime: '7 мин',
    tags: ['AI Agents', 'Grok Bot', 'Hermes Bot', 'Telegram'],
    coverImage: '/assets/drafts/bot-revolution/bot-weather-map.webp',
    coverAlt: 'The Bot Revolution — карта с командой AI-ботов',
    thumbnailImage: '/assets/drafts/bot-revolution/bot-weather-map-card.webp',
  },
  {
    slug: 'business-on-ai-agent-claude-code-paperclip-gstack',
    title: 'AI-агенты ведут проект, пока я в отпуске: Claude Code, Paperclip и GStack без магии',
    description: 'Как я настроил AI-агентов на проект, что сработало во время отпуска, что сломалось и какой workflow нужен, чтобы агент не просто менял код туда-сюда.',
    publishedAt: '2026-05-26',
    updatedAt: '2026-06-01',
    lang: 'ru',
    readingTime: '10 мин',
    tags: ['AI Agents', 'GStack', 'Claude Code'],
    coverImage: '/assets/blog/business-on-ai-agent-claude-code-paperclip-gstack/business-agents-cover.webp',
    coverAlt: 'Мем-обложка про Sentry, фикс и ревью, пока автор в отпуске',
  },
  {
    slug: 'claude-code-vs-codex-perehod',
    title: 'Claude Code или Codex: что выбрать для вайбкодинга и агентной разработки',
    description: 'Когда выбирать Claude Code, когда Codex, как делить роли между агентами, что делать с контекстом, MCP, skills, ревью и долгими задачами.',
    publishedAt: '2026-05-14',
    updatedAt: '2026-10-08',
    lang: 'ru',
    readingTime: '15 мин',
    tags: ['Claude Code', 'Codex', 'Cursor', 'AI Coding'],
    coverImage: '/assets/blog/claude-code-vs-codex-perehod/claude-codex-terminal-cover-20260707.webp',
    coverAlt: 'Мем-обложка в стиле terminal loop: Claude Code или Codex — выбирай флоу, не модель',
    thumbnailImage: '/assets/blog/claude-code-vs-codex-perehod/claude-codex-terminal-cover-20260707-card.webp',
  },
  {
    slug: 'gstack-goal-office-hours-ai-workflow',
    title: 'GStack, /goal и office hours: рабочий цикл для AI-агента без бесконечной простыни текста',
    description: 'Как связать office-hours, improve-codebase-architecture, Codex /goal и HTML-progress в нормальный цикл работы с AI-агентом.',
    publishedAt: '2026-05-21',
    updatedAt: '2026-06-06',
    lang: 'ru',
    readingTime: '7 мин',
    tags: ['GStack', 'Codex', 'Claude Code'],
    coverImage: '/assets/blog/gstack-goal-office-hours-ai-workflow/telegram-cover.webp',
    coverAlt: 'Скриншот из Telegram-поста про GStack, /goal и office hours',
  },
  {
    slug: 'improve-codebase-architecture-prompt',
    title: 'Claude Code skills для рефакторинга: что дать AI-агенту, когда задачи закончились',
    description: 'Два сильных skill для Claude Code и Cursor: improve-codebase-architecture и Thermo-Nuclear Code Quality Review. Как заставить агента искать архитектурный долг, а не косметический cleanup.',
    publishedAt: '2026-05-01',
    updatedAt: '2026-05-31',
    lang: 'ru',
    readingTime: '5 мин',
    tags: ['AI Agents', 'Refactoring', 'Skills'],
    coverImage: '/assets/blog/improve-codebase-architecture-prompt/architecture-prompt-cover.webp',
    coverAlt: 'Мем-обложка про улучшение архитектуры AI-агентом без поломки продакшена',
    thumbnailImage: '/assets/blog/improve-codebase-architecture-prompt/architecture-prompt-cover-card.webp',
  },
  {
    slug: 'my-ai-setup-2026-claude-code-cursor-spokenly-ghostty',
    title: 'Мой AI-сетап 2026: Claude Code, Cursor, Ghostty, Spokenly и база всех чатов',
    description: 'Практический AI setup из стрима с @og_mishgun: что реально ускоряет работу, зачем Ghostty, Spokenly, OwnYourChat и Descript, и как не утонуть в инструментах.',
    publishedAt: '2026-05-26',
    updatedAt: '2026-06-06',
    lang: 'ru',
    readingTime: '9 мин',
    tags: ['AI Tools', 'Claude Code', 'Productivity'],
    coverImage: '/assets/blog/my-ai-setup-2026-claude-code-cursor-spokenly-ghostty/phone-agent-meme.webp',
    coverAlt: 'Мем-картинка про общение с AI-агентом с телефона',
  },
  {
    slug: 'vibecoding-telegram-mini-app-claude-code',
    title: 'Telegram Mini App с Claude Code: llms.txt, крестики-нолики и деплой без чтения доков',
    description: 'Как я собрал source pack для Telegram Mini Apps, сделал llms.txt, сгенерил TMA с Claude Code и задеплоил игру. Чеклист, что ломается чаще всего.',
    seoTitle: 'Как сделать Telegram Mini App с Claude Code: llms.txt и деплой',
    seoDescription: 'Пошагово: source pack и llms.txt для Claude Code, проверка initData, viewport, HTTPS-деплой и BotFather. Пример Telegram Mini App и чеклист ошибок.',
    publishedAt: '2026-05-26',
    updatedAt: '2026-05-26',
    lang: 'ru',
    readingTime: '9 мин',
    tags: ['Telegram Mini Apps', 'Claude Code', 'Vibe Coding'],
    coverImage: '/assets/blog/vibecoding-telegram-mini-app-claude-code/tma-llms-cover.webp',
    coverAlt: 'Мем-обложка про llms.txt для Telegram Mini App и AI-агента, который сам читает документацию',
  },
]

const generatedArticlePostMeta: GeneratedPostMeta[] = [
  {
    slug: 'ai-agent-v-telegram-rabochiy-interfeis',
    title: 'AI-агент в Telegram: где заканчивается бот и начинается рабочий интерфейс',
    description: 'Чем AI-агент в Telegram отличается от обычного бота: память, tools, MCP, cron, профили, безопасность, UX и сценарии, где Telegram становится рабочим интерфейсом.',
    publishedAt: '2026-07-07',
    updatedAt: '2026-07-17',
    lang: 'ru',
    readingTime: '13 мин',
    tags: ['AI Agents', 'Telegram Automation', 'Hermes Agent', 'MCP', 'GBrain'],
    coverImage: '/assets/articles/ai-agent-v-telegram-rabochiy-interfeis/telegram-agent-terminal-cover-20260707.webp',
    coverAlt: 'Мем-обложка в стиле browser terminal: бот ждёт, агент делает',
  },
  {
    slug: 'ai-reels-seo-pipeline-telegram-claude-code',
    title: 'AI-рилзы для SEO: как собрать video pipeline из Telegram-трендов',
    description: 'Пайплайн AI-рилзов для SEO: Telegram/X трендвотчинг, быстрые видео-эксперименты, метрики saves/shares и превращение победителей в evergreen-страницы.',
    publishedAt: '2026-05-27',
    updatedAt: '2026-05-27',
    lang: 'ru',
    readingTime: '6 мин',
    tags: ['AI Agents', 'Telegram', 'Claude Code', 'Workflow', 'GBrain'],
    coverImage: '/assets/articles/ai-reels-seo-pipeline-telegram-claude-code/reels-seo-cover.webp',
    coverAlt: 'Мем-обложка с подписью Прости, я AI-рилз, меня собрали по метрикам',
  },
  {
    slug: 'dizayn-skilly-claude-code-codex',
    title: 'Дизайн-скиллы для Claude Code и Codex: сайты без AI slop',
    description: 'Подборка из 8 дизайн-скиллов для Claude Code и Codex: установка, примеры запросов, ограничения и порядок работы над сайтами, интерфейсами и графикой игр.',
    publishedAt: '2026-11-17',
    updatedAt: '2026-11-17',
    lang: 'ru',
    readingTime: '7 мин',
    tags: ['AI Agents', 'Claude Code', 'Codex', 'Skills', 'Дизайн'],
    coverImage: '/assets/articles/dizayn-skilly-claude-code-codex/hero.webp',
    coverAlt: 'Глитч-постер в сине-фиолетовых тонах с надписью «ДИЗАЙН-СКИЛЛЫ»',
    thumbnailImage: '/assets/articles/dizayn-skilly-claude-code-codex/hero-card.webp',
  },
  {
    slug: 'gde-deshevle-kupit-telegram-stars',
    title: 'Где дешевле купить звёзды тг: цены на 50, 100 и 1000 Stars',
    description: 'Сравнил цены на Telegram Stars в рублях у десяти продавцов и на Fragment. Сколько стоят 50, 100 и 1000 звёзд и как не попасть на двойника.',
    publishedAt: '2026-06-03',
    updatedAt: '2026-12-30',
    lang: 'ru',
    readingTime: '4 мин',
    tags: ['Telegram Stars', 'Telegram', 'TON', 'Fragment', 'SEO'],
    coverImage: '/assets/articles/gde-deshevle-kupit-telegram-stars/telegram-stars-cover.webp',
    coverAlt: 'Мемная обложка к сравнению сервисов, где дешевле купить Telegram Stars через СБП, карты и крипту',
    thumbnailImage: '/assets/articles/gde-deshevle-kupit-telegram-stars/telegram-stars-cover-card.webp',
  },
  {
    slug: 'gde-kupit-telegram-premium',
    title: 'Где купить Telegram Premium: цены, оплата из России и подарок',
    description: 'Сколько стоит Telegram Premium в официальном боте, на Fragment и у продавцов за рубли, что будет с ценой в январе 2027 и как не отдать аккаунт мошенникам.',
    seoTitle: 'Где купить тг премиум дешевле: цены и оплата из России',
    seoDescription: 'Цены Telegram Premium на 1, 3, 6 и 12 месяцев: официальный бот, Fragment и магазины с оплатой по СБП. Подорожание в январе 2027, подарок и безопасность.',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lang: 'ru',
    readingTime: '4 мин',
    tags: ['Telegram Premium', 'Telegram Stars', 'Telegram', 'Fragment'],
    coverImage: '/assets/articles/gde-kupit-telegram-premium/cover.webp',
    coverAlt: '"Цена Telegram Premium на год: 1990 ₽ в PremiumBot, 2593 ₽ в StarsZakup, 3106 ₽ в Split"',
  },
  {
    slug: 'hermes-agent-vps-telegram-setup',
    title: 'Hermes Agent on a VPS with Telegram: verified setup guide',
    description: 'Install Hermes Agent on a Linux VPS, connect a model and Telegram, run the gateway under systemd, and verify the complete message path.',
    publishedAt: '2026-08-11',
    updatedAt: '2026-12-24',
    lang: 'en',
    readingTime: '13 min',
    tags: ['Hermes Agent', 'AI agents', 'Telegram', 'VPS'],
    coverImage: '/assets/articles/hermes-agent-vps-telegram-setup/hermes-vps-telegram-cover-20260811.webp',
    coverAlt: 'Meme — install Hermes as you please, but verify every layer',
    thumbnailImage: '/assets/articles/hermes-agent-vps-telegram-setup/hermes-vps-telegram-cover-20260811-card.webp',
  },
  {
    slug: 'hermes-agent-vps-telegram-ustanovka',
    title: 'Hermes Agent на VPS с Telegram: установка и проверка по шагам',
    description: 'Как установить Hermes Agent на VPS, подключить модель и Telegram, запустить gateway как сервис и проверить весь путь от сообщения до ответа.',
    publishedAt: '2026-08-11',
    updatedAt: '2026-12-24',
    lang: 'ru',
    readingTime: '14 мин',
    tags: ['Hermes Agent', 'AI-агенты', 'Telegram', 'VPS'],
    coverImage: '/assets/articles/hermes-agent-vps-telegram-ustanovka/hermes-vps-telegram-cover-20260811.webp',
    coverAlt: 'Мем — HERMES ставить ты вправе, но по шагам проверять обязан',
    thumbnailImage: '/assets/articles/hermes-agent-vps-telegram-ustanovka/hermes-vps-telegram-cover-20260811-card.webp',
  },
  {
    slug: 'hermes-agent-vs-openclaw',
    title: 'Hermes Agent vs OpenClaw: что выбрать для AI-агента',
    description: 'Практическое сравнение Hermes Agent и OpenClaw: Telegram, установка, память, skills, MCP, cron, безопасность, токены и сценарии для self-hosted AI-агента.',
    publishedAt: '2026-05-28',
    updatedAt: '2026-12-24',
    lang: 'ru',
    readingTime: '15 мин',
    tags: ['AI Agents', 'Hermes Agent', 'OpenClaw', 'Telegram Automation', 'MCP'],
    coverImage: '/assets/articles/hermes-agent-vs-openclaw/hermes-openclaw-cover.webp',
    coverAlt: 'Мем-обложка Hermes vs OpenClaw про day-30 тест AI-агента',
    thumbnailImage: '/assets/articles/hermes-agent-vs-openclaw/hermes-openclaw-cover-card.webp',
  },
  {
    slug: 'how-to-analyze-ton-users-and-token-flows-on-dune',
    title: 'How to Analyze TON Users and Token Flows on Dune: A Practical Guide',
    description: 'Learn TON on-chain data analysis on Dune with SQL for real users, historical balances, token flows, Telegram Stars, and NFT marketplace volume estimates.',
    seoTitle: 'TON On-Chain Data Analysis on Dune: Advanced SQL Guide',
    seoDescription: 'Learn TON on-chain data analysis on Dune with SQL for real users, historical balances, token flows, Telegram Stars, and NFT marketplace volume estimates.',
    publishedAt: '2025-07-31',
    updatedAt: '2025-07-31',
    lang: 'en',
    readingTime: '15 min',
    tags: ['TON', 'Dune Analytics', 'On-Chain Analytics', 'SQL', 'Telegram Stars', 'NFT Data'],
    coverImage: '/assets/articles/how-to-analyze-ton-users-and-token-flows-on-dune/ton-users-token-flows-dune-guide.webp',
    coverAlt: 'TON on-chain data analysis on Dune guide covering users, balances, token flows, Telegram Stars, and NFT volumes',
  },
  {
    slug: 'kak-kupit-podarok-v-telegram-za-rubli',
    title: 'Как и где купить подарок в тг за рубли: обычный и NFT',
    description: 'Сколько стоят подарки в Telegram в рублях, когда выгоднее взять сразу подарок, а когда звёзды, и где купить NFT-подарок по СБП.',
    seoTitle: 'Как купить подарок в тг за рубли: цены обычных и NFT',
    seoDescription: 'Цены подарков в Telegram в рублях: сердечко, роза, торт, кольцо и NFT. Как оплатить по СБП, где дешевле и что проверить до оплаты.',
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
    lang: 'ru',
    readingTime: '4 мин',
    tags: ['Telegram Gifts', 'Telegram Stars', 'Telegram', 'NFT'],
    coverImage: '/assets/articles/kak-kupit-podarok-v-telegram-za-rubli/cover.webp',
    coverAlt: '"Подарки в Telegram за рубли: сердечко 35 ₽, роза 55 ₽, торт 75 ₽, кольцо 140 ₽"',
  },
  {
    slug: 'kak-pravilno-pisat-skilly-claude-code-7-oshibok',
    title: 'Claude Code skills: 7 ошибок в SKILL.md',
    description: 'Как писать Claude Code skills без prompt soup: триггер, границы, output format, supporting files, tests/evals и skill pack, который агент реально вызывает.',
    publishedAt: '2026-02-10',
    updatedAt: '2026-06-02',
    lang: 'ru',
    readingTime: '15 мин',
    tags: ['AI Agents', 'Claude Code', 'Skills', 'MCP'],
    coverImage: '/assets/articles/kak-pravilno-pisat-skilly-claude-code-7-oshibok/claude-code-skills-cover.webp',
    coverAlt: 'Мем-обложка SKILL.md / NOT PROMPT SOUP для статьи про Claude Code skills',
  },
  {
    slug: 'orca-t3-code-bb-multica-sravnenie',
    title: 'Orca, T3 Code или bb: что выбрать для агентов Claude Code и Codex',
    description: 'Отзывы практиков за 3 месяца — что хвалят и на что жалуются в T3 Code, bb, Orca, Multica, Paperclip и Hermes, и что поставить под свою задачу.',
    seoTitle: 'Orca vs T3 Code vs bb vs Multica: отзывы и что выбрать',
    seoDescription: 'Сравнение оболочек над Claude Code и Codex по отзывам из Telegram-чатов и GitHub issues. Пульт для своих сессий против штата ботов, таблицы и выбор под задачу.',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-28',
    lang: 'ru',
    readingTime: '6 мин',
    tags: ['AI Agents', 'Claude Code', 'Codex', 'Orca', 'T3 Code'],
    coverImage: '/assets/articles/orca-t3-code-bb-multica-sravnenie/cover.webp',
    coverAlt: '"Чёрная BMW в дрифте с номером CLAUDE CODE и подписью «Кузов новый. Мотор тот же.»"',
  },
  {
    slug: 'pamyat-hermes-codex',
    title: 'Как выбрать память для Hermes и Codex',
    description: 'Где хранить решения проекта, чтобы Hermes и Codex находили их в новом чате. Пример записи в Markdown и простой тест, который покажет, пригодится ли тебе GBrain.',
    seoTitle: 'Как выбрать память для Hermes и Codex: Markdown или GBrain',
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-18',
    lang: 'ru',
    readingTime: '4 мин',
    tags: ['Hermes Agent', 'Codex', 'GBrain', 'Markdown'],
    coverImage: '/assets/articles/pamyat-hermes-codex/hero.webp',
    coverAlt: 'На розовом фоне персонаж аниме держит синий раскладной телефон. Справа надпись «Память для агентов».',
  },
  {
    slug: 't3-code-chto-eto-ustanovka',
    title: 'T3 Code: что это, как скачать и подключить телефон',
    description: 'Кому T3 Code полезен, а кому хватит родного приложения. Команды установки, русский интерфейс, телефон с уведомлениями и что в нём бесит.',
    seoTitle: 'T3 Code: что это, скачать, русский язык и телефон',
    seoDescription: 'T3 Code собирает Claude Code, Codex и OpenCode в одном окне. Когда он нужен, команды установки, русский интерфейс, Android и iOS, отзывы и минусы.',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    lang: 'ru',
    readingTime: '3 мин',
    tags: ['AI Agents', 'Claude Code', 'Codex', 'T3 Code', 'MCP'],
    coverImage: '/assets/articles/t3-code-chto-eto-ustanovka/cover.webp',
    coverAlt: 'Мем: мартышка с телефоном в горячем источнике. «Одобрил агенту прямо из бани. А что одобрил, не прочитал»',
  },
  {
    slug: 't3-code-vs-orca-vs-bb',
    title: 'T3 Code vs Orca vs bb: which one to pick for Claude Code and Codex',
    description: 'T3 Code, Orca or bb? A verdict for each use case, the main complaints about each one, and when to choose bots such as Multica, Paperclip or Hermes.',
    seoTitle: 'T3 Code vs Orca vs bb: which one to pick',
    seoDescription: 'T3 Code, Orca and bb compared on user feedback and GitHub issues: phone and server use, several subscriptions, desktop support and what goes wrong.',
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
    lang: 'en',
    readingTime: '4 min',
    tags: ['AI Agents', 'Claude Code', 'Codex', 'Orca', 'T3 Code'],
    coverImage: '/assets/articles/orca-t3-code-bb-multica-sravnenie/cover-en.webp',
    coverAlt: 'A woman’s face in the sky over a dark green BMW drifting with the plate CLAUDE CODE and the caption “New body. Same engine.”',
  },
  {
    slug: 'telegram-bot-api-vs-mtproto-methods',
    title: 'Telegram Bot API vs MTProto: Methods Available to Bots',
    description: 'Which MTProto methods can Telegram bots call? A production-tested Bot API comparison with bot-token methods, user-only limits, and Telethon examples.',
    seoTitle: 'Can Telegram Bots Use MTProto? Bot API vs MTProto Methods',
    seoDescription: 'Yes: a BotFather token plus api_id/api_hash opens an MTProto session. Which methods bots can call (getParticipants, getFullUser) and which stay user-only.',
    publishedAt: '2026-07-19',
    updatedAt: '2026-07-19',
    lang: 'en',
    readingTime: '8 min',
    tags: ['Telegram', 'Telegram Bot API', 'MTProto', 'Telethon', 'Python'],
    coverImage: '/assets/articles/telegram-bot-api-vs-mtproto-methods/telegram-bot-api-mtproto-cover.webp',
    coverAlt: 'Telegram Bot API versus MTProto cover showing that the Bot API is not the limit',
    thumbnailImage: '/assets/articles/telegram-bot-api-vs-mtproto-methods/telegram-bot-api-mtproto-cover-card.webp',
  },
  {
    slug: 'telegram-bot-trends-august-2026',
    title: 'Telegram Bot and Mini App Trends: August 2026',
    description: 'Original August 2026 data on Telegram bot trends: gift casinos grew 104%, Stars resellers fell 39%, and 104 doorway bots reached 20.3M combined MAU.',
    seoTitle: 'Telegram Bot Trends 2026: Casinos, Stars, Doorway Bots',
    seoDescription: 'Original August 2026 data on Telegram bot trends: gift casinos grew 104%, Stars resellers fell 39%, and 104 doorway bots reached 20.3M combined MAU.',
    publishedAt: '2026-09-02',
    updatedAt: '2026-11-18',
    lang: 'en',
    readingTime: '9 min',
    tags: ['Telegram', 'Telegram Bots', 'Mini Apps', 'Data Analytics', 'Marketing'],
    coverImage: '/assets/articles/telegram-bots-mini-apps-trends-august-2026/telegram-gift-casinos-growth-en.webp',
    coverAlt: 'Telegram bot trends in August 2026: gift casinos grew 104% while Stars resellers fell 39%',
  },
  {
    slug: 'telegram-bots-mini-apps-trends-august-2026',
    title: 'Тренды Telegram-ботов и Mini Apps: август 2026',
    description: 'Разобрал тренды Telegram-ботов и Mini Apps за август 2026: казино на подарках +104%, реселлеры Stars −39% и 104 бота-дорвея на 20,3 млн MAU.',
    publishedAt: '2026-09-01',
    updatedAt: '2026-11-18',
    lang: 'ru',
    readingTime: '8 мин',
    tags: ['Telegram', 'Telegram Bots', 'Mini Apps', 'Data Analytics', 'Marketing'],
    coverImage: '/assets/articles/telegram-bots-mini-apps-trends-august-2026/telegram-gift-casinos-growth.webp',
    coverAlt: 'График трендов Telegram-ботов за август 2026: казино на подарках выросли на 104%, реселлеры Stars упали на 39%',
  },
  {
    slug: 'telegram-bot-trends-november-2026',
    title: 'Telegram Bot and Mini App Trends: November 2026',
    description: 'AI assistants gained 5.10 million MAU and Stars services grew 139.9% from October 18 to November 17. See the ten categories and the bots behind the gains.',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-24',
    lang: 'en',
    readingTime: '7 min',
    tags: ['Telegram', 'Telegram Bots', 'Mini Apps', 'Data Analytics'],
    coverImage: '/assets/articles/telegram-bots-mini-apps-trends-november-2026/cover-en.webp',
    coverAlt: 'A purple skeleton against a green background beside the words “Telegram bots, November 2026”.',
    thumbnailImage: '/assets/articles/telegram-bots-mini-apps-trends-november-2026/cover-en-card.webp',
  },
  {
    slug: 'telegram-bots-mini-apps-trends-november-2026',
    title: 'Тренды Telegram-ботов и Mini Apps: ноябрь 2026',
    description: 'С 18 октября по 17 ноября ИИ-ассистенты в Telegram прибавили 5,10 млн MAU, а сервисы Stars выросли на 139,9%. Десять ниш и боты с самым большим приростом.',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-24',
    lang: 'ru',
    readingTime: '7 мин',
    tags: ['Telegram', 'Telegram Bots', 'Mini Apps', 'Data Analytics'],
    coverImage: '/assets/articles/telegram-bots-mini-apps-trends-november-2026/cover-ru.webp',
    coverAlt: 'Фиолетовый скелет на зелёном фоне и надпись «Telegram-боты. Ноябрь 2026».',
    thumbnailImage: '/assets/articles/telegram-bots-mini-apps-trends-november-2026/cover-ru-card.webp',
  },
  {
    slug: 'ton-on-chain-data-analysis-dune',
    title: 'TON on-chain data analysis: quickstart on Dune',
    description: 'Learn TON on-chain data analysis on Dune with SQL examples for transactions, messages, addresses, jettons, DEX trades, prices, labels, and faster queries.',
    seoTitle: 'TON On-Chain Data Analysis on Dune: SQL Quickstart',
    seoDescription: 'Learn TON on-chain data analysis on Dune with SQL examples for transactions, messages, addresses, jettons, DEX trades, prices, labels, and faster queries.',
    publishedAt: '2025-02-25',
    updatedAt: '2025-02-25',
    lang: 'en',
    readingTime: '10 min',
    tags: ['TON', 'Dune Analytics', 'On-Chain Analytics', 'SQL', 'Jettons', 'DEX Data'],
    coverImage: '/assets/articles/ton-on-chain-data-analysis-dune/ton-on-chain-data-analysis-dune-cover.webp',
    coverAlt: 'Blue glass blockchain cubes representing TON on-chain data analysis on Dune',
  },
]

function byNewest(a: GeneratedPostMeta, b: GeneratedPostMeta) {
  return b.publishedAt.localeCompare(a.publishedAt)
}

function toListItem(post: GeneratedPostMeta, path: string): BlogListItem {
  return {
    path,
    title: post.title,
    description: post.description,
    publishedAt: post.publishedAt,
    readingTime: post.readingTime,
    tags: post.tags,
    thumbnail: post.thumbnailImage || post.coverImage,
  }
}

export const generatedBlogMeta = [...generatedBlogPostMeta].sort(byNewest)
export const generatedArticleMeta = [...generatedArticlePostMeta].sort(byNewest)

export function generatedBlogPath(slug: string, lang = 'ru') {
  return lang === 'en' ? `/en/blog/${slug}/` : `/ru/blog/${slug}/`
}

export function generatedArticlePath(slug: string, lang = 'ru') {
  return lang === 'en' ? `/en/articles/${slug}/` : `/ru/articles/${slug}/`
}

export const generatedEnglishBlogItems: BlogListItem[] = generatedBlogMeta
  .filter((post) => post.lang === 'en')
  .map((post) => toListItem(post, generatedBlogPath(post.slug, post.lang)))

export const generatedRussianBlogItems: BlogListItem[] = generatedBlogMeta
  .filter((post) => post.lang !== 'en')
  .map((post) => toListItem(post, generatedBlogPath(post.slug, post.lang)))

export const generatedEnglishArticleItems: BlogListItem[] = generatedArticleMeta
  .filter((post) => post.lang === 'en')
  .map((post) => toListItem(post, generatedArticlePath(post.slug, post.lang)))

export const generatedRussianArticleItems: BlogListItem[] = generatedArticleMeta
  .filter((post) => post.lang !== 'en')
  .map((post) => toListItem(post, generatedArticlePath(post.slug, post.lang)))
