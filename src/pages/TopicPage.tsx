import { Navigate, useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { ArticlePreviewCard } from '../components/ArticlePreviewCard'
import { Footer } from '../components/Footer'
import { TopicNav } from '../components/TopicNav'
import { absoluteUrl } from '../site'
import { getTopic, getTopicItems, isTopicIndexable, topicPath } from '../topics'
import { useDocumentMeta } from '../useDocumentMeta'

export function TopicPage() {
  const { slug } = useParams()
  const topic = getTopic(slug)
  const items = getTopicItems(slug)
  const indexable = isTopicIndexable(slug)

  if (!topic) return <Navigate to="/ru/articles/" replace />

  useDocumentMeta({
    title: `${topic.title} — Даниил Охлопков`,
    description: topic.description,
    canonical: absoluteUrl(topicPath(topic.slug)),
    lang: 'ru',
    alternates: {
      ru: absoluteUrl(topicPath(topic.slug)),
      'x-default': absoluteUrl(topicPath(topic.slug)),
    },
    robots: indexable ? 'index, follow' : 'noindex, follow',
  })

  // A featured link that only repeats a card below is dropped.
  const extraLinks = (topic.featuredLinks || []).filter((link) => !items.some((item) => item.path === link.href))

  return (
    <div className="page">
      <div className="subpage-header">
        <BackButton />
        <h1 className="subpage-title">{topic.title}</h1>
        <TopicNav current={topic.slug} />
      </div>

      {extraLinks.length > 0 && (
        <ul className="home-links topic-extra-links" aria-label={`Связанные материалы по теме ${topic.title}`}>
          {extraLinks.map((link) => (
            <li key={link.href}><a href={link.href}>{link.label}</a></li>
          ))}
        </ul>
      )}

      <main className="blog-list blog-preview-grid" aria-label={`Материалы по теме ${topic.title}`}>
        {!items.length && (
          <p>Пока здесь нет подборки. Смотрите <a href="/ru/articles/">все статьи</a>.</p>
        )}
        {items.map((item) => (
          <ArticlePreviewCard article={item} key={item.path} />
        ))}
      </main>

      <Footer />
    </div>
  )
}
