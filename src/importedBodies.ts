// Normalized imported article bodies that are ready without a fetch, by canonical path.
export const importedBodies = new Map<string, string>()

// The static page already holds the body. Read it back before React hydrates.
export function adoptImportedArticleBody(pathname: string, root: ParentNode) {
  const body = root.querySelector('[data-article-engine] > .article-body')
  if (!body) return
  const copy = body.cloneNode(true) as Element
  copy.querySelectorAll('.article-section-control').forEach((control) => control.remove())
  importedBodies.set(pathname.replace(/\/?$/, '/'), copy.innerHTML)
}
