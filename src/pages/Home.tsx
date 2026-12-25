import { ArticlePreviewCard } from '../components/ArticlePreviewCard'
import { Footer } from '../components/Footer'
import { absoluteUrl, SITE_DESCRIPTION } from '../site'
import { useDocumentMeta } from '../useDocumentMeta'
import { latestUniqueItems, russianArticleItems, russianBlogItems } from '../blog'
import { latestChatQuestions } from '../generatedChatQuestions'

const latestWritingItems = latestUniqueItems([...russianBlogItems, ...russianArticleItems], 6)

export function Home() {
  useDocumentMeta({
    title: 'Даниил Охлопков — AI-агенты, данные, TON и Telegram',
    description: SITE_DESCRIPTION,
    canonical: absoluteUrl('/'),
    lang: 'ru',
    alternates: {
      ru: absoluteUrl('/'),
      en: absoluteUrl('/en/'),
      'x-default': absoluteUrl('/'),
    },
  })

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-header-name">Даниил Охлопков</h1>
        <p className="page-header-bio">
          Пишу про AI-агентов, данные TON и Telegram. Инструменты проверяю на
          своих проектах. <a href="/about/">Обо мне</a>
        </p>
      </header>

      <main className="home-latest" aria-label="Свежие материалы">
        <section className="home-latest-section" aria-label="Свежие материалы">
          {latestWritingItems.map((article, index) => (
            <ArticlePreviewCard
              article={article}
              imageLoading={index < 3 ? 'eager' : 'lazy'}
              showDescription={index === 0}
              key={article.path}
            />
          ))}
        </section>

        <section aria-labelledby="home-chat">
          <h2 id="home-chat">Вопросы из чата @ohld_chat</h2>
          <ul className="home-links">
            {latestChatQuestions.map((q) => (
              <li key={q.slug}><a href={`/ru/chat/q/${q.slug}/`}>{q.h1}</a></li>
            ))}
            <li><a href="/ru/chat/">Все вопросы</a></li>
          </ul>
        </section>

        <section aria-labelledby="home-topics">
          <h2 id="home-topics">Темы</h2>
          <ul className="home-links home-links-topics">
            <li><a href="/topics/ai-agents/">AI-агенты</a></li>
            <li><a href="/topics/ai-tools/">AI-инструменты</a></li>
            <li><a href="/topics/claude-code/">Claude Code</a></li>
            <li><a href="/topics/codex/">Codex</a></li>
            <li><a href="/topics/web-scraping/">Web scraping</a></li>
            <li><a href="/topics/ton-data/">Данные TON</a></li>
            <li><a href="/topics/telegram-automation/">Автоматизация Telegram</a></li>
            <li><a href="/topics/second-brain/">Second brain</a></li>
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  )
}
