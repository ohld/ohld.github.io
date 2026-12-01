import fs from 'node:fs'
import path from 'node:path'

// Static chat pages built by scripts/chat/build.py into public/ (outside React routes).
// Shared by prerender (sitemap), write-migration-map and verify-static-migration.
// lastmod = the page's own `updated`; /mcp/ uses the visible <time class="upd"> in content/chat/mcp.html (bump it only on substantive edits).

export function chatPages(root = '.') {
  const mcpUpdated = fs.readFileSync(path.join(root, 'content', 'chat', 'mcp.html'), 'utf8').match(/<time class="upd" datetime="(\d{4}-\d{2}-\d{2})">/)[1]
  const questions = JSON.parse(fs.readFileSync(path.join(root, 'content', 'chat', 'questions.json'), 'utf8'))
  const kto = JSON.parse(fs.readFileSync(path.join(root, 'content', 'chat', 'kto-v-chate.json'), 'utf8'))
  return [
    { path: '/ru/chat/', updatedAt: questions.map((q) => q.updated).sort().at(-1), note: '@ohld_chat landing: questions from the public chat' },
    ...questions.map((q) => ({ path: `/ru/chat/q/${q.slug}/`, updatedAt: q.updated, note: 'Answer page built from public @ohld_chat messages' })),
    { path: '/ru/chat/kto-v-chate/', updatedAt: kto.generatedAt, note: 'Aggregate answers of the @ohld_chat join questionnaire' },
    { path: '/mcp/', updatedAt: mcpUpdated, note: 'Setup page for the @ohld_chat MCP server' },
  ]
}
