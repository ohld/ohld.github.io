import legacyRedirects from '../content/articles/legacy-redirects.json' with { type: 'json' }
import topicHubConfig from '../content/topic-hubs.json' with { type: 'json' }
import type { BlogListItem } from './blog.ts'
import { englishArticleItems, englishBlogItems, russianArticleItems, russianBlogItems } from './blog.ts'
import { getImportedArticles, importedArticleToListItem } from './importedArticles.ts'

export interface TopicDefinition {
  slug: string
  label: string
  enLabel?: string
  // Set only where the home page words the topic differently from its title or label.
  homeLabel?: string
  homeEnLabel?: string
  title: string
  description: string
  aliases: string[]
  articlePaths?: string[]
  // Stays open for readers, leaves search and the sitemap.
  noindex?: boolean
  featuredLinks?: Array<{
    href: string
    label: string
  }>
}

interface TopicHubConfig {
  minItemsForIndex?: number
  homeTopicSlugs?: string[]
  hubs: TopicDefinition[]
}

type LegacyRedirect = { from: string; to: string }

const config = topicHubConfig as TopicHubConfig
const legacyRedirectFromPaths = new Set((legacyRedirects as LegacyRedirect[]).map((redirect) => canonicalPath(redirect.from)))

export const minTopicItemsForIndex = config.minItemsForIndex || 2
export const topicDefinitions: TopicDefinition[] = config.hubs.map((topic) => ({
  ...topic,
  aliases: topic.aliases || [],
  articlePaths: topic.articlePaths || [],
}))

function canonicalPath(pathname: string) {
  const pathOnly = pathname.split('?')[0].split('#')[0] || '/'
  if (pathOnly === '/') return '/'
  return pathOnly.endsWith('/') ? pathOnly : `${pathOnly}/`
}

function listItemKey(pathname: string) {
  return canonicalPath(pathname)
}

function byNewest(a: BlogListItem, b: BlogListItem) {
  return b.publishedAt.localeCompare(a.publishedAt)
}

function uniqueItems(items: BlogListItem[]) {
  const byPath = new Map<string, BlogListItem>()
  for (const item of items) {
    const key = listItemKey(item.path)
    if (!byPath.has(key) && !legacyRedirectFromPaths.has(key)) byPath.set(key, item)
  }
  return [...byPath.values()]
}

export function getAllArticleItems() {
  return uniqueItems([
    ...russianBlogItems,
    ...englishBlogItems,
    ...russianArticleItems,
    ...englishArticleItems,
    ...getImportedArticles().map(importedArticleToListItem),
  ]).sort(byNewest)
}

function itemsByPath() {
  return new Map(getAllArticleItems().map((item) => [listItemKey(item.path), item]))
}

function configuredItemsForTopic(topic: TopicDefinition) {
  const byPath = itemsByPath()
  return (topic.articlePaths || [])
    .map((pathname) => byPath.get(listItemKey(pathname)))
    .filter((item): item is BlogListItem => Boolean(item))
}

// A whole tag, never a substring of the title or description.
function itemMatchesTopic(item: BlogListItem, topic: TopicDefinition) {
  const names = new Set([topic.label, topic.enLabel, ...topic.aliases].map((name) => name?.toLowerCase()))
  return item.tags.some((tag) => names.has(tag.toLowerCase()))
}

export function getTopic(slug: string | undefined) {
  return topicDefinitions.find((topic) => topic.slug === slug)
}

export function getConfiguredTopicItems(slug: string | undefined) {
  const topic = getTopic(slug)
  return topic ? configuredItemsForTopic(topic) : []
}

export function isTopicIndexable(slug: string | undefined) {
  return !getTopic(slug)?.noindex && getConfiguredTopicItems(slug).length >= minTopicItemsForIndex
}

export function getTopicItems(slug: string | undefined) {
  const topic = getTopic(slug)
  if (!topic) return []

  // Listed articlePaths first, in their order; then everything tagged with the topic, newest first.
  // Chinese articles join only when listed by hand.
  const configuredItems = configuredItemsForTopic(topic)
  const skipped = new Set([
    ...configuredItems.map((item) => listItemKey(item.path)),
    ...getImportedArticles().filter((article) => article.lang === 'zh').map((article) => listItemKey(article.path)),
  ])
  const items = [
    ...configuredItems,
    ...getAllArticleItems().filter((item) => !skipped.has(listItemKey(item.path)) && itemMatchesTopic(item, topic)),
  ]
  // A post that keeps its title in both languages gets one card, the first of the two.
  return items.filter((item, index) => items.findIndex(({ title }) => title === item.title) === index)
}

export function getPrimaryTopicForItem(item: BlogListItem) {
  const itemPath = listItemKey(item.path)
  const configuredTopic = topicDefinitions.find((topic) =>
    (topic.articlePaths || []).some((pathname) => listItemKey(pathname) === itemPath),
  )
  if (configuredTopic) return configuredTopic
  return topicDefinitions.find((topic) => itemMatchesTopic(item, topic)) || null
}

export const homeTopics = (config.homeTopicSlugs || []).flatMap((slug) => getTopic(slug) || [])

export function topicPath(slug: string) {
  return `/topics/${slug}/`
}
