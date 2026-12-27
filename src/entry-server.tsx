import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import importedContent from '../content/articles/imported-content.json'
import App from './App'
import { importedBodies } from './importedBodies'
import { normalizeImportedArticleBody } from './importedArticleContent'

for (const article of importedContent) importedBodies.set(article.path, normalizeImportedArticleBody(article.path, article.bodyHtml))

// scripts/prerender.mjs calls this for every route it writes. A route that throws or is not a page fails the build.
export async function render(url: string) {
  const errors: unknown[] = []
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    // Past this size React hides a long article in a div that only its script reveals.
    { progressiveChunkSize: Infinity, onError: (error) => { errors.push(error) } },
  )
  const html = await new Response(prelude).text()
  if (errors.length) throw errors[0]
  if (!/<h1[\s>]/.test(html) || html.includes('data-not-found')) throw new Error(`${url}: not a rendered page`)
  return html
}
