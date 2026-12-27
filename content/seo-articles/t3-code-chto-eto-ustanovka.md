---
title: T3 Code: что это, как скачать и подключить телефон
description: Кому T3 Code полезен, а кому хватит родного приложения. Команды установки, русский интерфейс, телефон с уведомлениями и что в нём бесит.
seoTitle: T3 Code: что это, скачать, русский язык и телефон
seoDescription: T3 Code собирает Claude Code, Codex и OpenCode в одном окне. Когда он нужен, команды установки, русский интерфейс, Android и iOS, отзывы и минусы.
publishedAt: 2026-12-26
updatedAt: 2026-12-26
readingTime: 3 мин
lang: ru
slug: t3-code-chto-eto-ustanovka
tags: AI Agents, Claude Code, Codex, T3 Code, MCP
primaryKeyword: t3 code
secondaryKeywords: t3 code что это; t3 code скачать; t3 code на русском; t3 code android; t3 code apk; t3 code docker; t3 code отзывы; t3 code vs codex app; t3 code opencode; t3 code mcp
searchIntent: Инструкция
coverImage: /assets/articles/t3-code-chto-eto-ustanovka/cover.webp
coverAlt: Мем: мартышка с телефоном в горячем источнике. «Одобрил агенту прямо из бани. А что одобрил, не прочитал»
---

[T3 Code](https://t3.codes/) собирает Claude Code, Codex, OpenCode и других агентов в одном окне, а задачи им можно кидать с телефона. Он бесплатный, с открытым кодом. Агенты работают на твоём компьютере или сервере и на твоих подписках.

## Когда ставить

- **Один агент, один компьютер.** Не ставь, хватит родного приложения.
- **Несколько агентов.** Ставь. Все треды лежат в одном списке, и Claude может [сам отдавать задачи Codex](https://t.me/ohld_chat/67834). Старые разговоры Claude и Codex [импортируются](https://github.com/pingdotgg/t3code/blob/main/docs/user/welcome-page.md) при первом запуске.
- **Хочешь работать с телефона.** Ставь. Участник моего чата держит T3 [на домашнем компьютере, который всегда включён](https://t.me/ohld_chat/66124), а на VPS у него запасная копия. Как ещё управлять агентом на сервере, [собрал тут](/ru/chat/q/agent-na-servere/).
- **Нужен свой бот в Telegram.** Другой участник поставил T3 на VPS и попросил агента поднять рядом бота. Получился [«любимый аналог Hermes»](https://t.me/ohld_chat/66170).
- **Нужны боты с ролями.** Это к Orca, вот [сравнение с отзывами](/ru/articles/orca-t3-code-bb-multica-sravnenie/).

Я тоже перешёл на T3 Code, и мне [перестало хватать подписки Claude за $100](https://t.me/ohld_chat/67832). Сам T3, [по словам авторов](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md), лишнего не тратит. Расход по всем агентам видно в разделе **Usage**.

## Скачать и запустить

| Куда | Как |
| --- | --- |
| macOS | `brew install --cask t3-code` |
| Windows | `winget install T3Tools.T3Code` |
| Arch Linux | `yay -S t3code-bin` |
| Debian, Ubuntu | `.deb` с [t3.codes/download](https://t3.codes/download) |
| Просто посмотреть | `npx t3@latest` |

На сервер без экрана, Linux или macOS:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

После запуска:

1. На первом экране нажми **Set up** у своего агента. T3 поставит его и откроет вход.
2. Включи русский: **Settings → General → Language**. Перевод местами кривой, в декабре пользователь насчитал в нём [517 ошибок](https://github.com/pingdotgg/t3code/issues/50589).
3. Проверь права. По умолчанию стоит [Full access](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md): агент правит файлы и запускает команды без вопросов. Хочешь подтверждать сам, выбери под полем ввода **Supervised**, по-русски «Под контролем».

![Настройки T3 Code на русском: раздел «Основные», список языков, выбран «Русский»](/assets/articles/t3-code-chto-eto-ustanovka/russian-ui.webp)

## Подключить телефон

1. Поставь приложение из [Google Play](https://play.google.com/store/apps/details?id=com.t3tools.t3code) или [App Store](https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824). APK бери только из [релизов на GitHub](https://github.com/pingdotgg/t3code/releases?q=android-beta-), это бета.
2. В приложении на компьютере открой **Settings → Sharing & access**, войди и включи **T3 Connect**. На сервере вместо этого выполни `t3 up` и открой ссылку.
3. На телефоне войди в тот же аккаунт, машина появится сама. Три машины бесплатно.
4. Включи [уведомления](https://github.com/pingdotgg/t3code/blob/main/docs/user/mobile-notifications.md): **Publish agent activity** на компьютере и **Device Notifications** на телефоне. Агент позовёт, когда закончит или упрётся в вопрос.

Если закрыть окно T3 на компьютере, агенты остановятся. На Windows и Linux это лечит **Settings → Labs → Keep running in tray**, на сервере `t3 up` сразу ставит фоновую службу.

Можно и без аккаунта: `t3 up --lan` и `t3 pair` в домашней сети или Tailscale. Но уведомлений тогда не будет.

## Что бесит

Theo, автор T3 Code, сам записал часовой ролик [«Everything I Hate About T3 Code»](https://youtu.be/8m89zd891xo). Главное из него:

- [своего облака нет](https://youtu.be/8m89zd891xo?t=2540): агенты живут, пока включена твоя машина;
- [настройки не переезжают](https://youtu.be/8m89zd891xo?t=1310) между машинами;
- [группы тредов сырые](https://youtu.be/8m89zd891xo?t=569);
- [диктовка слабая](https://youtu.be/8m89zd891xo?t=221).

С русским диктовка ещё хуже: модель по умолчанию понимает только английский. Русские модели, GigaAM и Whisper, качаются в **Settings → Voice → Advanced → Models**. На iPhone русская речь [может записаться английскими словами](https://github.com/pingdotgg/t3code/issues/66437).

## Если не работает

- **Агента нет в списке.** Войди в него на той машине, где стоит T3, или укажи путь к нему в поле **Command**.
- **Телефон не видит сервер.** Выполни `t3 connect status`. Нужен исходящий порт 7844, его часто режет рабочий VPN.
- **OpenCode спрашивает разрешение на всё.** Режим **Auto** у него [работает как Supervised](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-opencode.md).
- **После обновления стало хуже.** Откатись: `t3 update <версия> --allow-downgrade`. Не выйдет, если новая версия уже изменила базу.

## Docker, баны, Россия, MCP

- **Docker.** Официального образа нет. На сервер ставь командой выше.
- **Баны.** Авторы пишут, что за T3 Code [не банят](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md). В моём чате рассказывали про баны за Antigravity, но [в родном приложении Google банят тоже](https://t.me/ohld_chat/66030).
- **Россия.** У самого T3 запретов по странам в документации нет. Но России нет в списках [Anthropic](https://www.anthropic.com/legal/supported-regions) и [OpenAI](https://developers.openai.com/api/docs/supported-countries), а их правила действуют и внутри T3.
- **MCP.** Внешний Claude Code или Codex может [создавать треды в T3](https://github.com/pingdotgg/t3code/blob/main/docs/user/outside-agents.md). Адрес покажет `t3 mcp url`.
