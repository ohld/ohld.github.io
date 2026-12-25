import type { BlogListItem } from '../blog'
import { SITE_THUMBNAIL, formatDate } from '../site'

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
