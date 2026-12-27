import assert from 'node:assert/strict'
import test from 'node:test'
import { changedUrls } from './submit-indexnow.mjs'

const sitemap = (...rows) => rows.map(([page, lastmod]) => `<url><loc>https://okhlopkov.com/${page}/</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`).join('\n')

test('only new, changed and removed pages are submitted', () => {
  const previous = sitemap(['same', '2026-01-01'], ['undated'], ['changed', '2026-01-01'], ['removed'])
  const current = sitemap(['same', '2026-01-01'], ['undated'], ['changed', '2026-02-01'], ['new'])
  assert.deepEqual(changedUrls(previous, current), ['changed', 'new', 'removed'].map((page) => `https://okhlopkov.com/${page}/`))
  assert.deepEqual(changedUrls(current, current), [])
})
