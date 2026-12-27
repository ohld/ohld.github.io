import { lazy, Suspense, useEffect, useMemo } from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Home } from './pages/Home'
import { EnglishHome } from './pages/EnglishHome'
import { NotFound } from './pages/NotFound'
import { SiteHeader } from './components/SiteHeader'
import { trackDocumentLinkClick, trackRouteView, useScrollDepth } from './analytics'

// Routes the bot can deep-link into via t.me/ohldbot/ooo?startapp=<slug>.
// Old `closed` deeplinks remap to `private-channel` for backward compat.
const VALID_START_PARAMS = new Set([
  'about', 'posts', 'blog', 'ai-agents', 'ai-course', 'private-channel', 'closed', 'work-together', 'markdown-vs-html',
])
const START_PARAM_REDIRECTS: Record<string, string> = {
  'ai-agents': '/topics/ai-agents/',
  'ai-course': '/ru/articles/',
  posts: '/ru/blog/',
  blog: '/ru/blog/',
  closed: '/private-channel/',
}

const BlogIndex = lazy(() => import('./pages/BlogIndex').then(m => ({ default: m.BlogIndex })))
const EnglishBlogIndex = lazy(() => import('./pages/EnglishBlogIndex').then(m => ({ default: m.EnglishBlogIndex })))
const ArticlesIndex = lazy(() => import('./pages/ArticlesIndex').then(m => ({ default: m.ArticlesIndex })))
const EnglishArticlesIndex = lazy(() => import('./pages/EnglishArticlesIndex').then(m => ({ default: m.EnglishArticlesIndex })))
const ArticlePage = lazy(() => import('./pages/BlogArticle').then(m => ({ default: m.BlogArticle })))
const GeneratedBlogPost = lazy(() => import('./pages/GeneratedBlogPost').then(m => ({ default: m.GeneratedBlogPost })))
const TopicPage = lazy(() => import('./pages/TopicPage').then(m => ({ default: m.TopicPage })))
const ClosedChannel = lazy(() => import('./pages/ClosedChannel').then(m => ({ default: m.ClosedChannel })))
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })))
const EnglishAbout = lazy(() => import('./pages/EnglishAbout').then(m => ({ default: m.EnglishAbout })))
const MarkdownVsHtml = lazy(() => import('./pages/MarkdownVsHtml').then(m => ({ default: m.MarkdownVsHtml })))
const Privacy = lazy(() => import('./pages/Privacy').then(m => ({ default: m.Privacy })))
const Archive = lazy(() => import('./pages/Archive').then(m => ({ default: m.Archive })))
const TelegramMap = lazy(() => import('./pages/TelegramMap').then(m => ({ default: m.TelegramMap })))
const ImportedArticle = lazy(() => import('./pages/ImportedArticle').then(m => ({ default: m.ImportedArticle })))
const BotRevolutionArticle = lazy(() => import('./pages/BotRevolutionDraft').then(m => ({ default: m.BotRevolutionArticle })))
const EnglishBotRevolutionArticle = lazy(() => import('./pages/EnglishBotRevolution').then(m => ({ default: m.EnglishBotRevolutionArticle })))

function usePageTracking() {
  const location = useLocation()
  const routePath = `${location.pathname}${location.search || ''}`
  const getScrollDepth = useMemo(() => useScrollDepth(), [routePath])

  useEffect(() => {
    let firstFrame: number | null = null
    let secondFrame: number | null = null

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        trackRouteView(routePath, { source: 'react-router' })
      })
    })

    const trackBotPageView = () => {
      const initData = window.Telegram?.WebApp?.initData
      if (!window.__IS_TMA__ || !initData) return
      fetch('https://ohldbot.swanrate.com/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ initData, page: location.pathname }),
      }).catch(() => {})
    }
    trackBotPageView()

    const onScroll = () => getScrollDepth()
    const onTelegramReady = () => trackBotPageView()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('telegram-webapp-ready', onTelegramReady)
    return () => {
      if (firstFrame !== null) window.cancelAnimationFrame(firstFrame)
      if (secondFrame !== null) window.cancelAnimationFrame(secondFrame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('telegram-webapp-ready', onTelegramReady)
    }
  }, [location.pathname, location.search, routePath, getScrollDepth])
}

function useDocumentLinkTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented
        || event.button !== 0
        || event.metaKey
        || event.ctrlKey
        || event.shiftKey
        || event.altKey
      ) return

      const target = event.target instanceof Element ? event.target : null
      const link = target?.closest<HTMLAnchorElement>('a[href]')
      if (link) trackDocumentLinkClick(link)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}

function useStartParamNavigation() {
  const navigate = useNavigate()
  useEffect(() => {
    const maybeNavigate = () => {
      const startParam = window.Telegram?.WebApp?.initDataUnsafe?.start_param
      if (startParam && VALID_START_PARAMS.has(startParam) && location.pathname === '/') {
        const target = START_PARAM_REDIRECTS[startParam] || `/${startParam}`
        navigate(target, { replace: true })
      }
    }
    maybeNavigate()
    window.addEventListener('telegram-webapp-ready', maybeNavigate)
    return () => window.removeEventListener('telegram-webapp-ready', maybeNavigate)
  }, [navigate])
}

function LegacyTelegramMapRedirect() {
  const location = useLocation()
  return (
    <Navigate
      to={{
        pathname: '/karta-postov-telegram/',
        search: location.search,
        hash: location.hash,
      }}
      replace
    />
  )
}

function LegacyBotRevolutionRedirect() {
  const location = useLocation()
  return (
    <Navigate
      to={{
        pathname: '/ru/blog/bot-revolution/',
        search: location.search,
        hash: location.hash,
      }}
      replace
    />
  )
}

function App() {
  usePageTracking()
  useDocumentLinkTracking()
  useStartParamNavigation()

  return (
    <>
      <SiteHeader />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ru" element={<Navigate to="/" replace />} />
          <Route path="/en" element={<EnglishHome />} />
          <Route path="/en/blog" element={<EnglishBlogIndex />} />
          <Route path="/en/blog/bot-revolution" element={<EnglishBotRevolutionArticle />} />
          <Route path="/en/blog/:slug" element={<GeneratedBlogPost />} />
          <Route path="/en/articles" element={<EnglishArticlesIndex />} />
          <Route path="/en/articles/:slug" element={<ArticlePage />} />
          <Route path="/en/about" element={<EnglishAbout />} />
          <Route path="/posts" element={<Navigate to="/ru/blog" replace />} />
          <Route path="/ru/blog" element={<BlogIndex />} />
          <Route path="/ru/blog/bot-revolution" element={<BotRevolutionArticle />} />
          <Route path="/ru/blog/:slug" element={<GeneratedBlogPost />} />
          <Route path="/ru/articles" element={<ArticlesIndex />} />
          <Route path="/ru/articles/:slug" element={<ArticlePage />} />
          <Route path="/blog" element={<Navigate to="/ru/blog" replace />} />
          <Route path="/blog/hermes-agent-vs-openclaw" element={<Navigate to="/ru/articles/hermes-agent-vs-openclaw" replace />} />
          <Route path="/blog/ai-tools-for-designers-design-engineering-agents" element={<Navigate to="/ru/articles/ai-tools-for-designers-design-engineering-agents" replace />} />
          <Route path="/blog/:slug" element={<GeneratedBlogPost />} />
          <Route path="/articles" element={<Navigate to="/ru/articles" replace />} />
          <Route path="/articles/:slug" element={<ArticlePage />} />
          <Route path="/topics/:slug" element={<TopicPage />} />
          <Route path="/ai-agents" element={<Navigate to="/topics/ai-agents" replace />} />
          <Route path="/ai-course" element={<Navigate to="/articles" replace />} />
          <Route path="/private-channel" element={<ClosedChannel />} />
          <Route path="/closed" element={<Navigate to="/private-channel" replace />} />
          <Route path="/author/okhlopkov" element={<Navigate to="/about/" replace />} />
          <Route path="/projects" element={<Navigate to="/about" replace />} />
          <Route path="/work-together" element={<Navigate to="/about" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/markdown-vs-html" element={<Navigate to="/articles/markdown-vs-html" replace />} />
          <Route path="/articles/markdown-vs-html" element={<MarkdownVsHtml />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/telegram-map" element={<LegacyTelegramMapRedirect />} />
          <Route path="/karta-postov-telegram" element={<TelegramMap />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/drafts/bot-revolution" element={<LegacyBotRevolutionRedirect />} />
          <Route path="/:slug" element={<ImportedArticle />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
