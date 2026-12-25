import type { BlogListItem } from '../blog'
import { SITE_THUMBNAIL } from '../site'

function formatDate(isoDate: string, lang: 'ru' | 'en') {
  const dayAndMonth = new Date(isoDate).toLocaleDateString(lang === 'en' ? 'en-GB' : 'ru', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
  return `${dayAndMonth} ${isoDate.slice(0, 4)}`
}

export function ArticlePreviewCard({
  article,
  imageLoading = 'lazy',
  lang = 'ru',
  showDescription = true,
}: {
  article: BlogListItem
  imageLoading?: 'eager' | 'lazy'
  lang?: 'ru' | 'en'
  showDescription?: boolean
}) {
  const thumbnail = article.thumbnail || SITE_THUMBNAIL

  return (
    <article className="article-preview-card">
      <a className="article-preview-hitarea" href={article.path} aria-label={article.title} />
      <img
        className="article-preview-thumb"
        src={thumbnail}
        alt={article.title}
        loading={imageLoading}
        fetchPriority={imageLoading === 'eager' ? 'high' : undefined}
        decoding="async"
      />
      <h2>{article.title}</h2>
      {showDescription && <p>{article.description}</p>}
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, lang)}</time>
    </article>
  )
}
