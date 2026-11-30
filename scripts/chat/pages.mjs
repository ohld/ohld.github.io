import fs from 'node:fs'
import path from 'node:path'

// Static chat pages built by scripts/chat/build.py into public/ (outside React routes).
// Shared by prerender (sitemap), write-migration-map and verify-static-migration.
// lastmod = the page's own `updated`; bump MCP_PAGE_UPDATED only on substantive /mcp/ edits.
const MCP_PAGE_UPDATED = '2026-11-30'

export function chatPages(root = '.') {
  const questions = JSON.parse(fs.readFileSync(path.join(root, 'content', 'chat', 'questions.json'), 'utf8'))
  return [
    { path: '/ru/chat/', updatedAt: questions.map((q) => q.updated).sort().at(-1), note: '@ohld_chat landing: questions from the public chat' },
    ...questions.map((q) => ({ path: `/ru/chat/q/${q.slug}/`, updatedAt: q.updated, note: 'Answer page built from public @ohld_chat messages' })),
    { path: '/mcp/', updatedAt: MCP_PAGE_UPDATED, note: 'Setup page for the @ohld_chat MCP server' },
  ]
}
