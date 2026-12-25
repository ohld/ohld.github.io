import { postBodies } from './generatedBlogPosts'

const loaded = new Map<string, Promise<string>>()

// One promise per post: React's use() needs the same one on every render.
export function loadPostBody(path: string) {
  let body = loaded.get(path)
  if (!body) {
    body = postBodies[path]().then((file) => file.default.replace(/^---\n[\s\S]*?\n---\n/, '').trim())
    loaded.set(path, body)
  }
  return body
}
