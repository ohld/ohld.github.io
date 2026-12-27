import { use } from 'react'
import { Navigate, useLocation, useParams } from 'react-router-dom'
import { ArticleLayout } from '../components/ArticleLayout'
import { generatedBlogMeta, generatedBlogPath } from '../generatedBlogMetadata'
import { markdownToHtml } from '../markdown'
import { loadPostBody } from '../postBody'
import { markdownToPlainText } from '../structuredData'

export function GeneratedBlogPost() {
  const { slug } = useParams()
  const location = useLocation()
  const requestedLang = location.pathname.startsWith('/en/') ? 'en' : 'ru'
  const post = generatedBlogMeta.find((item) => item.slug === slug && item.lang === requestedLang)

  if (!post) return <Navigate to={requestedLang === 'en' ? '/en/blog/' : '/ru/blog/'} replace />
  const canonical = generatedBlogPath(post.slug, post.lang)
  const currentPath = location.pathname.endsWith('/') ? location.pathname : `${location.pathname}/`
  if (currentPath !== canonical) return <Navigate to={canonical} replace />
  const body = use(loadPostBody(canonical))

  return (
    <ArticleLayout
      title={post.title}
      description={post.description}
      seoTitle={post.seoTitle}
      seoDescription={post.seoDescription}
      canonical={canonical}
      lang={post.lang}
      date={post.updatedAt}
      publishedAt={post.publishedAt}
      updatedAt={post.updatedAt}
      readingTime={post.readingTime}
      alternates={post.slug === 'bot-revolution'
        ? {
            ru: generatedBlogPath(post.slug, 'ru'),
            en: generatedBlogPath(post.slug, 'en'),
            'x-default': generatedBlogPath(post.slug, 'ru'),
          }
        : {
            [post.lang]: canonical,
            'x-default': canonical,
          }}
      heroImage={post.coverImage}
      heroAlt={post.coverAlt}
      tags={post.tags}
      section={post.lang === 'en' ? 'Blog' : 'Блог'}
      bodyText={markdownToPlainText(body)}
      bodyHtml={markdownToHtml(body)}
    />
  )
}
