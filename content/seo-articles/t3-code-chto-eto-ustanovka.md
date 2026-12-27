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
- **Несколько агентов.** Ставь. Все треды лежат в одном списке, и Claude может [сам отдавать задачи Codex](https://t.me/ohld_chat/67834). Разговоры Claude и Codex за последние 30 дней [импортируются](https://github.com/pingdotgg/t3code/blob/main/docs/user/welcome-page.md) при первом запуске.
- **Хочешь работать с телефона.** Ставь. Участник моего чата держит T3 [на личном компьютере, который всегда включён](https://t.me/ohld_chat/66124), а на сервере запасной, если тот выключится. Как ещё управлять агентом на сервере, [собрал тут](/ru/chat/q/agent-na-servere/).
- **Нужен свой бот в Telegram.** Другой участник поставил T3 на сервер и попросил агента поднять рядом бота. Теперь [пишет агенту через Telegram](https://t.me/ohld_chat/66170).
- **Нужны боты с ролями.** Это к Orca, вот [сравнение с отзывами](/ru/articles/orca-t3-code-bb-multica-sravnenie/).

Я тоже перешёл на T3 Code, и мне [перестало хватать подписки Claude за $100](https://t.me/ohld_chat/67832). Лимит Claude, [по словам авторов](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md), тратится так же, как в самом Claude Code. Расход по всем агентам видно в разделе **Usage**.

## Скачать и запустить

| Куда | Как |
| --- | --- |
| macOS | `brew install --cask t3-code` |
| Windows | `winget install T3Tools.T3Code` |
| Arch Linux | `yay -S t3code-bin` |
| Debian, Ubuntu | `.deb` с [t3.codes/download](https://t3.codes/download) |
| Просто посмотреть | `npx t3@latest`, нужен Node.js |

На сервер без экрана, Linux или Mac на Apple Silicon:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

После запуска:

1. На первом экране нажми **Set up** у Claude Code, Codex или Antigravity: T3 поставит агента и проведёт через вход. OpenCode поставь сам и выполни `opencode auth login`.
2. Включи русский: **Settings → General → Language**. Перевод местами кривой, в декабре пользователь насчитал в нём [517 замечаний, 36 из них серьёзные](https://github.com/pingdotgg/t3code/issues/50589).
3. Проверь права. По умолчанию стоит [Full access](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md): агент правит файлы и запускает команды без вопросов. Хочешь подтверждать сам, выбери **Supervised** («Под контролем») в **Settings → Threads → New threads → Permissions**. Под полем ввода режим меняется только для одного треда.

![Настройка «Язык» в T3 Code: список языков, выбран «Русский», интерфейс на русском](/assets/articles/t3-code-chto-eto-ustanovka/russian-ui.webp)

## Подключить телефон

1. Поставь приложение из [Google Play](https://play.google.com/store/apps/details?id=com.t3tools.t3code) или [App Store](https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824). APK бери только из [релизов на GitHub](https://github.com/pingdotgg/t3code/releases?q=android-beta-), это бета.
2. В приложении на компьютере открой **Settings → Sharing & access**, войди и включи **T3 Connect**. На сервере вместо этого выполни `t3 up` и открой ссылку.
3. На телефоне войди в тот же аккаунт, машина появится сама. Три машины бесплатно.
4. Включи [уведомления](https://github.com/pingdotgg/t3code/blob/main/docs/user/mobile-notifications.md): **Publish agent activity** на компьютере и **Device Notifications** на телефоне. Агент позовёт, когда закончит или упрётся в вопрос.

На Windows и Linux агенты остановятся, если закрыть окно T3. Включи **Settings → Labs → Keep running in tray**. На сервере `t3 up` сам ставит фоновую службу.

Можно и без аккаунта: `t3 up --lan` и `t3 pair` в домашней сети или Tailscale. Но уведомлений тогда не будет.

## Что бесит

Theo, автор T3 Code, сам записал ролик на 51 минуту [«Everything I Hate About T3 Code»](https://youtu.be/8m89zd891xo). Что его бесит:

- [запустить агента в облаке T3 нельзя](https://youtu.be/8m89zd891xo?t=2540);
- [настройки не переезжают](https://youtu.be/8m89zd891xo?t=1310) между машинами сами, их можно только скопировать кнопкой **Apply to all**;
- [группы тредов сырые](https://youtu.be/8m89zd891xo?t=569);
- [диктовка слабая](https://youtu.be/8m89zd891xo?t=221).

С русским диктовка ещё хуже: модель по умолчанию понимает только английский. Русские модели, GigaAM и Whisper, качаются в **Settings → Voice → Advanced → Models**. На iPhone русская речь [может записаться английскими словами](https://github.com/pingdotgg/t3code/issues/66437).

## Если не работает

- **Агента нет в списке.** Войди в него на той машине, где стоит T3, или укажи путь к нему в **Settings → Providers → Command**.
- **Телефон не видит сервер.** Выполни на сервере `t3 connect status`. T3 Connect нужен исходящий порт 7844, его может закрывать рабочий VPN.
- **OpenCode спрашивает разрешение на всё.** Режим **Auto** у него [работает как Supervised](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-opencode.md).
- **После обновления стало хуже.** На сервере откатись: `t3 update <версия> --allow-downgrade`. Не выйдет, если новая версия уже изменила базу.

## Docker, баны, Россия, MCP

- **Docker.** Официального образа нет.
- **Баны.** Авторы пишут, что за T3 Code [не банят](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md). В моём чате рассказывали про баны за Antigravity, и в T3, и в родном приложении Google.
- **Россия.** У самого T3 запретов по странам в документации нет. Но России нет в списках [Anthropic](https://www.anthropic.com/legal/supported-regions) и [OpenAI](https://developers.openai.com/api/docs/supported-countries), а их правила действуют и внутри T3.
- **MCP.** Claude Code или Codex из терминала может [создавать треды в T3](https://github.com/pingdotgg/t3code/blob/main/docs/user/outside-agents.md). Адрес покажет `t3 mcp url`.
