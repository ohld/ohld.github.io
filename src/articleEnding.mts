import importedIndex from '../content/articles/imported-index.json' with { type: 'json' }
import legacyRedirects from '../content/articles/legacy-redirects.json' with { type: 'json' }
import topicHubs from '../content/topic-hubs.json' with { type: 'json' }
import { getEnhancedArticleTitle } from './articleSeoEnhancements.ts'
import { generatedArticleMeta, generatedArticlePath, generatedBlogMeta, generatedBlogPath } from './generatedBlogMetadata.ts'

export const CHAT_JOIN_URL = 'https://t.me/+31ks9Iv9HbpkNDQy'
// Tagged invite link: Telegram counts joins from the site by it.
export const TELEGRAM_CHANNEL_URL = 'https://t.me/+klIZiMe4w30zZTgy'

interface RelatedArticle {
  path: string
  title: string
  lang: string
  tags: readonly string[]
  publishedAt: string
}

interface TopicHub {
  aliases: readonly string[]
  articlePaths?: readonly string[]
}

function articlePathKey(path: string) {
  return path.replace(/\/+$/, '') + '/'
}

function topicMembership(article: RelatedArticle, hubs: readonly TopicHub[]) {
  const text = [article.title, ...article.tags].join(' ').toLowerCase()
  return hubs.filter((hub) =>
    hub.articlePaths?.some((path) => articlePathKey(path) === article.path) ||
    hub.aliases.some((alias) => text.includes(alias.toLowerCase())),
  )
}

export function selectRelatedArticles(
  article: RelatedArticle,
  candidates: readonly RelatedArticle[],
  hubs: readonly TopicHub[],
  preferredPaths: readonly string[] = [],
) {
  const path = articlePathKey(article.path)
  const tags = new Set(article.tags.map((tag) => tag.toLowerCase()))
  const topics = new Set(topicMembership({ ...article, path }, hubs))
  const seen = new Set([path])

  return candidates.flatMap((candidate) => {
    const path = articlePathKey(candidate.path)
    if (candidate.lang !== article.lang || seen.has(path)) return []
    seen.add(path)
    const item = { ...candidate, path }
    const sharedTags = new Set(candidate.tags.map((tag) => tag.toLowerCase()).filter((tag) => tags.has(tag)))
    const sharedTopics = topicMembership(item, hubs).filter((topic) => topics.has(topic))
    const preference = preferredPaths.indexOf(path)
    return [{ item, tagCount: sharedTags.size, topicCount: sharedTopics.length, preference }]
  })
    // Keep authored recommendations first, then use affinities and a stable tie-break.
    .sort((a, b) => Number(a.preference < 0) - Number(b.preference < 0)
      || a.preference - b.preference
      || b.tagCount - a.tagCount
      || b.topicCount - a.topicCount
      || b.item.publishedAt.localeCompare(a.item.publishedAt)
      || a.item.path.localeCompare(b.item.path, 'en'))
    .slice(0, 3)
    .map(({ item }) => item)
}

const redirectPaths = new Set(legacyRedirects.map(({ from }) => articlePathKey(from)))
const articleInventory: RelatedArticle[] = [
  ...generatedBlogMeta.map((post) => ({ ...post, path: generatedBlogPath(post.slug, post.lang) })),
  ...generatedArticleMeta.map((post) => ({ ...post, path: generatedArticlePath(post.slug, post.lang) })),
  ...importedIndex
    .filter(({ path }) => !redirectPaths.has(articlePathKey(path)))
    .map((post) => ({ ...post, title: getEnhancedArticleTitle(post.path, post.title) })),
]
const authoredRecommendations: Record<string, string[]> = {
  // Frozen until 2027-01-17: links to and from compaction-explained are being measured,
  // so a newer article must not push one out of these three lists.
  '/21-questions-ai-agent-knowledge-gaps/': [
    '/en/blog/bot-revolution/',
    '/en/articles/hermes-agent-vps-telegram-setup/',
    '/claude-code-compaction-explained/',
  ],
  '/en-show-me-ai-setup-ghostty-ownyourchat-descript/': [
    '/ai-tools-march-2026-honest-review/',
    '/en/articles/hermes-agent-vps-telegram-setup/',
    '/claude-code-compaction-explained/',
  ],
  '/claude-code-compaction-explained/': [
    '/en/articles/hermes-agent-vps-telegram-setup/',
    '/claude-code-setup-mcp-hooks-skills-2026/',
    '/en/blog/bot-revolution/',
  ],
  '/en/articles/t3-code-vs-orca-vs-bb/': [
    '/en/articles/hermes-agent-vps-telegram-setup/',
    '/always-on-ai-agent-server-setup/',
    '/en/blog/bot-revolution/',
  ],
  '/ru/blog/bot-revolution/': [
    '/ru/blog/business-on-ai-agent-claude-code-paperclip-gstack/',
    '/ru/articles/hermes-agent-vs-openclaw/',
  ],
  '/en/blog/bot-revolution/': [
    '/en/articles/hermes-agent-vps-telegram-setup/',
    '/en/articles/telegram-bot-api-vs-mtproto-methods/',
  ],
}

const relatedLinkLabels: Record<string, string> = {
  '/ru/articles/ai-reels-seo-pipeline-telegram-claude-code/': 'Как собрать AI-рилзы из трендов Telegram',
}

// Trial set for the visible «about the chat» note: Russian articles on working with agents.
export const CHAT_NOTE_PATHS = new Set([
  '/ru/blog/ai-agents-s-chego-nachat/',
  '/ru/blog/claude-code-vs-codex-perehod/',
  '/ru/articles/hermes-agent-vs-openclaw/',
  '/ru/articles/pamyat-hermes-codex/',
  '/ru/articles/orca-t3-code-bb-multica-sravnenie/',
])
const chatNote = {
  title: 'Про чат @ohld_chat',
  body: 'Это русскоязычный Telegram-чат практиков AI-агентов: Claude Code, Codex, Cursor, MCP — что работает, что сломалось, куда уходят лимиты. Подойдёт тем, кто уже сам работает с агентами и хочет спрашивать и делиться опытом. Веду его я, вход по заявке с короткой анкетой.',
  link: 'Подать заявку в @ohld_chat',
}

const copy = {
  ru: {
    about: '/about/',
    author: 'Даниил Охлопков',
    bio: 'Strategic Analytics Lead @ TOP.co. Пишет об AI-агентах, данных и автоматизации в Telegram.',
    related: 'Читать ещё',
    channel: 'Telegram-канал',
    chat: 'Telegram-чат',
  },
  en: {
    about: '/en/about/',
    author: 'Daniil Okhlopkov',
    bio: 'Strategic Analytics Lead @ TOP.co. Writes about AI agents, on-chain data, and Telegram automation.',
    related: 'Read next',
    channel: 'Telegram channel',
    chat: 'Telegram chat',
  },
}

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function articleEnding(path: string) {
  const key = articlePathKey(path)
  const article = articleInventory.find((entry) => entry.path === key)
  if (!article || (article.lang !== 'ru' && article.lang !== 'en')) return
  return {
    text: copy[article.lang],
    related: selectRelatedArticles(article, articleInventory, topicHubs.hubs, authoredRecommendations[key])
      .map(({ path, title }) => ({ path, title: relatedLinkLabels[path] || title })),
    note: CHAT_NOTE_PATHS.has(key) ? chatNote : undefined,
    ctaPrefix: key.endsWith('/blog/bot-revolution/') ? 'bot_revolution' : 'article_footer',
  }
}

export function articleEndingHtml(path: string) {
  const ending = articleEnding(path)
  if (!ending) return ''
  const { text, related, note, ctaPrefix } = ending
  return `<aside class="article-ending">${note ? `
    <div class="article-ending-chat-note">
      <strong>${note.title}</strong>
      <p>${note.body}</p>
      <a href="${CHAT_JOIN_URL}" target="_blank" rel="noopener noreferrer" data-cta-id="article_note_chat">${note.link}</a>
    </div>` : ''}
    <div class="article-ending-author">
      <img src="/assets/drafts/bot-revolution/telegram-cards/dan-channel-96.webp" alt="${text.author}" width="48" height="48" loading="lazy" />
      <div>
        <a href="${text.about}"><strong>${text.author}</strong></a>
        <a href="https://www.linkedin.com/in/danokhlopkov/">LinkedIn</a>
        <p>${text.bio}</p>
      </div>
    </div>
    <nav class="article-ending-related" aria-label="${text.related}">
      <strong>${text.related}</strong>
      <ul>${related.map((item) => `<li><a href="${escapeHtml(item.path)}">${escapeHtml(item.title)}</a></li>`).join('')}</ul>
    </nav>
    <div class="article-ending-telegram">
      <a href="${TELEGRAM_CHANNEL_URL}" target="_blank" rel="noopener noreferrer" data-cta-id="${ctaPrefix}_channel">${text.channel}</a>
      <a href="${CHAT_JOIN_URL}" target="_blank" rel="noopener noreferrer" data-cta-id="${ctaPrefix}_chat">${text.chat}</a>
    </div>
  </aside>`
}

export function articleEndingMarkdown(path: string) {
  const ending = articleEnding(path)
  if (!ending) return ''
  const links = ending.related.map((item) => `- [${item.title.replace(/[\\\[\]]/g, '\\$&')}](${item.path})`)
  const { note } = ending
  const chat = note ? `\n\n## ${note.title}\n\n${note.body}\n\n[${note.link}](${CHAT_JOIN_URL})` : ''
  return `${chat}\n\n## ${ending.text.related}\n\n${links.join('\n')}`
}
