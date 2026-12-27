import { BackButton } from '../components/BackButton'
import { ArticlePreviewCard } from '../components/ArticlePreviewCard'
import { Footer } from '../components/Footer'
import { TopicNav } from '../components/TopicNav'
import { russianArticleItems } from '../blog'
import { absoluteUrl } from '../site'
import { useDocumentMeta } from '../useDocumentMeta'

export function ArticlesIndex() {
  useDocumentMeta({
    title: 'Статьи — Даниил Охлопков',
    description: 'Гайды и сравнения Даниила Охлопкова про AI-агентов, OpenClaw, Hermes Agent, Claude Code, Codex, MCP, design engineering и Telegram workflows.',
    canonical: absoluteUrl('/ru/articles/'),
    lang: 'ru',
    alternates: {
      ru: absoluteUrl('/ru/articles/'),
      en: absoluteUrl('/en/articles/'),
      'x-default': absoluteUrl('/ru/articles/'),
    },
  })

  return (
    <div className="page">
      <div className="subpage-header">
        <BackButton />
        <h1 className="subpage-title">Статьи</h1>
        <TopicNav />
      </div>

      <main className="blog-list blog-preview-grid" aria-label="Статьи">
        {russianArticleItems.map((article) => (
          <ArticlePreviewCard article={article} key={article.path} />
        ))}
      </main>

      <Footer />
    </div>
  )
}
