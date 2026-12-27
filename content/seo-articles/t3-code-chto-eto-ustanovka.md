---
title: T3 Code: что это, как скачать и подключить телефон
description: T3 Code для Claude Code, Codex, OpenCode и Antigravity. Установка на компьютер, сервер и телефон, доступ через T3 Connect и что делать при сбоях.
seoTitle: T3 Code: что это, скачать, Android и удалённый доступ
seoDescription: Что такое T3 Code и кому он нужен. Команды установки для macOS, Windows и Linux, приложение для Android и APK, T3 Connect, Docker, MCP и сбои.
publishedAt: 2026-12-26
updatedAt: 2026-12-26
readingTime: 6 мин
lang: ru
slug: t3-code-chto-eto-ustanovka
tags: AI Agents, Claude Code, Codex, T3 Code, MCP
primaryKeyword: t3 code
secondaryKeywords: t3 code что это; t3 code скачать; t3 code android; t3 code apk; t3 code docker; t3 code relay; t3 code в россии; t3 code opencode; t3 code antigravity; t3 code mcp
searchIntent: Инструкция
coverImage: /assets/articles/t3-code-chto-eto-ustanovka/cover.webp
coverAlt: Мем: мартышка с телефоном в горячем источнике. «Одобрил агенту прямо из бани. А что одобрил, не прочитал»
---

[T3 Code](https://t3.codes/) собирает Claude Code, Codex, OpenCode и других агентов в одном окне и даёт пульт к ним с телефона. Это бесплатная программа с открытым кодом для твоего компьютера или сервера. Она нужна тем, у кого уже есть подписка или API-ключ и кто ведёт несколько задач сразу или хочет отвечать агентам вдали от компьютера.

Проверено 26 декабря 2026 года по [репозиторию](https://github.com/pingdotgg/t3code) и документации, стабильная версия 0.1.18. Проект меняется быстро: есть ещё ночные сборки.

## Кому подойдёт

**Подойдёт,** если ты:

- пользуешься двумя и более агентами и устал переключаться между окнами;
- держишь агентов на сервере или домашнем компьютере и отвечаешь им с телефона;
- хочешь, чтобы задачи шли параллельно, каждая в своём git worktree (отдельной копии репозитория).

**Не подойдёт,** если:

- у тебя нет ни подписки, ни API-ключа: своих моделей и токенов у T3 Code нет;
- нужны локальные модели: их [не поддерживают](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md);
- одного агента и его родного приложения тебе уже хватает.

## Что поддерживает

По [README](https://github.com/pingdotgg/t3code): Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, GitHub Copilot и любой агент с протоколом ACP.

- **OpenCode:** нужна версия [1.14.19 и новее или 2.0.18 и новее](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-opencode.md), ветка 1.x поддерживается ограниченно.
- **Antigravity:** T3 Code запускает [официального агента Google](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-antigravity.md), ставит CLI и открывает вход через Google.

## Как скачать и установить

Сначала поставь T3 Code на ту машину, где будут работать агенты. Готовые установщики лежат на [t3.codes/download](https://t3.codes/download).

| Система | Команда |
| --- | --- |
| macOS | `brew install --cask t3-code` |
| Windows | `winget install T3Tools.T3Code` |
| Arch Linux | `yay -S t3code-bin` |
| Debian, Ubuntu | `.deb` из [релизов](https://github.com/pingdotgg/t3code/releases), затем `sudo apt install ./T3-Code-*.deb` |

На сервере без экрана поставь консольную версию. На macOS и Linux:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

На Windows в PowerShell:

```powershell
irm https://t3.codes/install.ps1 | iex
```

Попробовать без установки можно через `npx t3@latest` (нужен Node.js). Для Mac на Intel отдельного консольного `t3` нет, бери [приложение](https://github.com/pingdotgg/t3code/blob/main/docs/user/install.md).

**Docker.** Официального образа и инструкции для запуска T3 Code в Docker нет: в репозитории есть только devcontainer для разработки самой программы.

## Первый запуск со своей подпиской

1. Запусти приложение или команду `t3`.
2. На экране приветствия или в **Settings → Providers** нажми **Set up** рядом с Claude или Codex: программа поставит CLI, если его нет, и откроет вход. Вручную это `claude auth login` и `codex login`.
3. Для OpenCode поставь его сам и выполни `opencode auth login`.
4. Добавь папку проекта и начни тред.

До первой задачи проверь две настройки. Новые треды по умолчанию получают [Full access](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md): агент правит файлы и запускает команды без вопросов. Если это не нужно, выбери **Supervised**. И ещё программа отправляет [статистику использования](https://github.com/pingdotgg/t3code/blob/main/docs/user/telemetry.md) без промптов и кода: её отключают в **Settings → General → Privacy & telemetry** или переменной `T3CODE_TELEMETRY_ENABLED=false`.

Авторы пишут в FAQ, что за T3 Code не банят: программа укладывается в правила Claude Code, Codex и Antigravity. Это их оценка, а решают Anthropic, OpenAI и Google. Автоматического переключения аккаунтов по лимиту там [намеренно нет](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md), но рабочий и личный аккаунт можно добавить и переключать руками.

## Телефон: Android, APK и iOS

Приложение берут в [Google Play](https://play.google.com/store/apps/details?id=com.t3tools.t3code) или [App Store](https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824) (нужна iOS 18 или новее). APK для Android лежат в [релизах android-beta](https://github.com/pingdotgg/t3code/releases?q=android-beta-): это необязательные бета-сборки, в них возможны баги.

Телефон работает пультом. Агенты крутятся на компьютере или сервере, и он должен быть включён.

Как подключить телефон к своему компьютеру:

1. На компьютере открой в T3 Code **Settings → Sharing & access**, войди в аккаунт и включи **T3 Connect**.
2. На телефоне войди в тот же аккаунт. Компьютер появится в списке сам.
3. Не закрывай окно программы: вместе с ним остановится сервер. На Windows и Linux это меняет **Settings → Labs → Keep running in tray**.

## Сервер и удалённый доступ: T3 Connect, relay, Tailscale

На сервере достаточно одной команды:

```bash
t3 up
```

Она настраивает доступ с других устройств. Открой выданную ссылку, войди и на телефоне зайди в тот же аккаунт T3 Connect.

[T3 Connect](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md) не требует проброса портов на роутере. Трафик идёт через туннель Cloudflare, а relay самого T3 только связывает устройства и [не пропускает через себя твои сессии](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md). Бесплатно можно подключить до 3 машин с агентами, телефоны и браузеры не считаются.

Без T3 Connect телефон подключают через `t3 up --lan` и `t3 pair` в локальной сети или Tailscale. С компьютера можно зайти и по SSH из настроек десктопного приложения. Веб-версия [app.t3.codes](https://app.t3.codes) работает только по HTTPS.

Ещё на сервере пригодятся:

- **Фоновый сервис:** его ставит сама `t3 up`, агенты продолжат работать после выхода из SSH. Проверить: `t3 service status`, поставить заново: `t3 service install`.
- **Задачи по расписанию:** **Settings → Scheduled tasks**, в том числе [запуск по вебхуку](https://github.com/pingdotgg/t3code/blob/main/docs/user/project-settings.md).

Где держать агентов и чем ставить им задачи с телефона, участники моего чата разбирали в [отдельном ответе](/ru/chat/q/agent-na-servere/).

## MCP и субагенты

Агент внутри T3 Code может [поручить часть работы другому агенту](https://github.com/pingdotgg/t3code/blob/main/docs/user/subagents.md): например, Claude отдаёт ревью Codex в отдельном worktree. Напиши в задаче `@` и часть названия модели.

Обратная связка тоже есть: внешний Claude Code или Codex [подключается к T3 Code по MCP](https://github.com/pingdotgg/t3code/blob/main/docs/user/outside-agents.md) и создаёт там треды.

```bash
claude mcp add --transport http t3 https://<адрес-машины>/mcp
claude mcp login t3
```

Полный адрес вместе с `/mcp` покажет `t3 mcp url`. Для входа нужен `https://` или `localhost`.

## Что ломается и как чинить

- **Агент не виден в списке.** Чаще всего CLI не установлен на сервере, не выполнен вход или он не попал в `PATH`. Войди прямо на сервере или укажи путь в поле **Command**.
- **Телефон не видит сервер.** Проверь, что машина не спит, и выполни `t3 connect status`. Туннелю нужен исходящий порт 7844 по TCP и UDP: его могут резать рабочий VPN или Tailscale exit node. Если порт открыт, перезапусти сервер: `t3 service restart`.
- **Лимит Claude тает слишком быстро.** Это исправили в версии 0.1.7, обнови T3 Code на машине с агентами.
- **OpenCode спрашивает разрешение на всё.** Режим Auto для него работает как Supervised, а на игнорирование правил есть [открытый issue](https://github.com/pingdotgg/t3code/issues/11458).
- **Не работает встроенный браузер на Linux.** Один раз выполни `sudo t3 browser setup`.
- **Что-то сломалось после обновления.** Зафиксировать версию можно командой `t3 update <версия> --allow-downgrade`. Откат не сработает, если новая версия уже изменила базу данных.

## T3 Code в России

В документации T3 Code ограничений по странам нет. Ограничения есть у моделей: России нет в списках поддерживаемых стран [Anthropic](https://www.anthropic.com/legal/supported-regions) и [OpenAI](https://developers.openai.com/api/docs/supported-countries). T3 Code запускает твои Claude Code и Codex, поэтому правила этих компаний действуют и внутри него.

## T3 Code или Orca

- T3 Code берут за простой интерфейс над несколькими агентами. Один участник чата описал это так: [один UI на всё](https://t.me/ohld_chat/58130).
- Orca берут за оркестрацию и ботов с ролями. Параллельные worktree и задачи по расписанию есть в обеих.

Отзывы, жалобы и выбор под задачу я собрал в [сравнении Orca, T3 Code и bb](/ru/articles/orca-t3-code-bb-multica-sravnenie/). Про саму Orca есть [ответ из чата](/ru/chat/q/orca-agent-ide/). Если нужен личный ассистент в Telegram, а не пульт для кода, посмотри [установку Hermes Agent на VPS](/ru/articles/hermes-agent-vps-telegram-ustanovka/).

## FAQ

### T3 Code платный?

Нет, программа бесплатная, код под лицензией MIT. Платишь за подписку или API своего агента. Платный T3 Chat поднимает лимит T3 Connect с 3 машин до 10 или 100.

### Где скачать T3 Code?

На [t3.codes/download](https://t3.codes/download), в релизах на GitHub или через пакетный менеджер из таблицы выше.

### Можно без подписки, по API-ключу?

Да. Добавь ещё один провайдер со своими переменными окружения, например [OpenRouter для Claude](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-claude.md).

### Мой код уходит на серверы T3?

Код и промпты идут с твоей машины напрямую провайдеру модели, так сказано в [FAQ](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md).
