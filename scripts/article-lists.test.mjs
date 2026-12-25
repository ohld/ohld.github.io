import assert from 'node:assert/strict'
import test from 'node:test'
import { englishArticleItems, russianArticleItems, russianBlogItems } from '../src/blog.ts'
import { getTopicItems, topicDefinitions } from '../src/topics.ts'

test('article lists are newest first', () => {
  for (const items of [russianBlogItems, russianArticleItems, englishArticleItems]) {
    const dates = items.map((item) => item.publishedAt)
    assert.deepEqual(dates, [...dates].sort().reverse())
  }
})

test('a topic takes listed paths first, then only whole-tag matches', () => {
  for (const topic of topicDefinitions) {
    const names = [topic.label, topic.enLabel, ...topic.aliases].map((name) => name?.toLowerCase())
    const items = getTopicItems(topic.slug)
    const listed = items.filter((item) => topic.articlePaths.includes(item.path))
    assert.deepEqual(items.slice(0, listed.length), listed, topic.slug)
    for (const item of items.slice(listed.length)) {
      assert.ok(item.tags.some((tag) => names.includes(tag.toLowerCase())), `${topic.slug}: ${item.path}`)
    }
  }
})
