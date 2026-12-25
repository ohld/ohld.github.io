import { ArticlePreviewCard } from '../components/ArticlePreviewCard'
import { Footer } from '../components/Footer'
import { absoluteUrl } from '../site'
import { useDocumentMeta } from '../useDocumentMeta'
import { englishArticleItems, englishBlogItems, latestUniqueItems } from '../blog'

const latestWritingItems = latestUniqueItems([...englishBlogItems, ...englishArticleItems], 6)

export function EnglishHome() {
  useDocumentMeta({
    title: 'Daniil Okhlopkov — AI agents, data, TON and Telegram',
    description: 'Practical notes on AI agents, OpenClaw, Hermes Agent, Codex, Claude Code, MCP, TON analytics and Telegram automation by Daniil Okhlopkov.',
    canonical: absoluteUrl('/en/'),
    lang: 'en',
    alternates: {
      ru: absoluteUrl('/'),
      en: absoluteUrl('/en/'),
      'x-default': absoluteUrl('/'),
    },
  })

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-header-name">Daniil Okhlopkov</h1>
        <p className="page-header-bio">
          I write about AI agents, TON data and Telegram. I test the tools on my
          own projects. <a href="/en/about/">About me</a>
        </p>
      </header>

      <main className="home-latest" aria-label="Latest writing">
        <section className="home-latest-section" aria-label="Latest writing">
          {latestWritingItems.map((article, index) => (
            <ArticlePreviewCard
              article={article}
              imageLoading={index < 3 ? 'eager' : 'lazy'}
              lang="en"
              showDescription={index === 0}
              key={article.path}
            />
          ))}
        </section>

        <section aria-labelledby="home-topics">
          <h2 id="home-topics">Topics</h2>
          <ul className="home-links home-links-topics">
            <li><a href="/topics/ai-agents/">AI agents</a></li>
            <li><a href="/topics/ai-tools/">AI tools</a></li>
            <li><a href="/topics/claude-code/">Claude Code</a></li>
            <li><a href="/topics/codex/">Codex</a></li>
            <li><a href="/topics/web-scraping/">Web scraping</a></li>
            <li><a href="/topics/ton-data/">TON data</a></li>
            <li><a href="/topics/telegram-automation/">Telegram automation</a></li>
            <li><a href="/topics/second-brain/">Second brain</a></li>
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  )
}
