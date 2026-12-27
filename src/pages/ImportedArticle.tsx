import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { ArticleLayout } from '../components/ArticleLayout'
import { loadImportedArticleBody } from '../importedArticleContent'
import { importedBodies } from '../importedBodies'
import {
  getImportedArticleByPath,
  importedArticleAlternates,
} from '../importedArticles'
import { getLegacyRedirect } from '../legacyRedirects'
import { NotFound } from './NotFound'

export function ImportedArticle() {
  const location = useLocation()
  const article = getImportedArticleByPath(location.pathname)
  const legacyRedirect = getLegacyRedirect(location.pathname)
  // Only re-renders once a fetched body is in the map.
  const [, setLoadedPath] = useState('')
  const [loadError, setLoadError] = useState(false)
  const bodyHtml = (article && importedBodies.get(article.path)) || ''

  useEffect(() => {
    if (!article || legacyRedirect || importedBodies.has(article.path)) return
    let active = true
    setLoadError(false)
    loadImportedArticleBody(article)
      .then(() => {
        if (active) setLoadedPath(article.path)
      })
      .catch(() => {
        if (active) setLoadError(true)
      })
    return () => {
      active = false
    }
  }, [article, legacyRedirect])

  if (legacyRedirect) return <Navigate to={legacyRedirect} replace />
  if (!article) return <NotFound />

  return (
    <ArticleLayout
      title={article.title}
      seoTitle={article.seoTitle}
      seoDescription={article.seoDescription}
      description={article.description}
      canonical={article.path}
      lang={article.lang}
      date={article.updatedAt}
      publishedAt={article.publishedAt}
      updatedAt={article.updatedAt}
      readingTime={article.readingTime}
      backTo={article.lang === 'en' ? '/en/blog/' : '/ru/blog/'}
      heroImage={article.heroImage}
      tags={article.tags}
      section={article.lang === 'en' ? 'Blog' : 'Блог'}
      alternates={importedArticleAlternates(article.path) || {
        [article.lang]: article.path,
        'x-default': article.path,
      }}
      bodyHtml={bodyHtml}
      bodyText={bodyHtml ? undefined : article.description}
    >
      <div className="article-loading" role={loadError ? 'alert' : 'status'}>
        {loadError
          ? article.lang === 'en' ? 'Article failed to load.' : 'Статья не загрузилась.'
          : article.lang === 'en' ? 'Loading article...' : 'Загружаю статью...'}
      </div>
    </ArticleLayout>
  )
}
