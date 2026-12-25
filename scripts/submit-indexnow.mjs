#!/usr/bin/env node
// Tells IndexNow which pages are new, changed (lastmod) or gone since the previous deploy.
//   node scripts/submit-indexnow.mjs <previous-sitemap.xml> [current-sitemap.xml]
// INDEXNOW_DRY_RUN=1 lists the URLs without any request.
import fs from 'node:fs'
import { setTimeout as delay } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'

const INDEXNOW_KEY = '16f3585acc2f41a2b4ff657222850145'
const host = 'okhlopkov.com'
const keyLocation = `https://${host}/${INDEXNOW_KEY}.txt`
const endpoint = 'https://api.indexnow.org/indexnow'

function lastmodByUrl(xml) {
  return new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => [
    entry.match(/<loc>([^<]*)<\/loc>/)?.[1].trim().replace(/&amp;/g, '&'),
    entry.match(/<lastmod>([^<]*)<\/lastmod>/)?.[1].trim() || '',
  ]).filter(([url]) => url?.startsWith(`https://${host}/`)))
}

export function changedUrls(previousXml, currentXml) {
  const before = lastmodByUrl(previousXml)
  const after = lastmodByUrl(currentXml)
  return [...new Set([...after.keys(), ...before.keys()])]
    .filter((url) => !before.has(url) || !after.has(url) || before.get(url) !== after.get(url))
}

async function request(url, init) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(url, init)
      const body = (await res.text()).trim()
      if (res.status === 200 || res.status === 202) return body
      throw new Error(`${url}: ${res.status} ${res.statusText} ${body}`)
    } catch (error) {
      if (attempt === 3) throw error
      await delay(attempt * 2000)
    }
  }
}

async function main([previousFile, currentFile = 'dist/sitemap.xml']) {
  const previousXml = previousFile && fs.existsSync(previousFile) ? fs.readFileSync(previousFile, 'utf8') : ''
  // Without the previous sitemap every page would look new, so nothing is sent.
  if (!lastmodByUrl(previousXml).size) {
    console.log('::warning::IndexNow: no previous sitemap, nothing submitted')
    return
  }
  const currentXml = fs.readFileSync(currentFile, 'utf8')
  if (!lastmodByUrl(currentXml).size) throw new Error(`${currentFile}: no URLs`)
  const urlList = changedUrls(previousXml, currentXml)
  if (!urlList.length) {
    console.log('IndexNow: no new, changed or removed pages')
    return
  }
  console.log(urlList.join('\n'))
  if (process.env.INDEXNOW_DRY_RUN === '1') {
    console.log(`[dry-run] would submit ${urlList.length} URLs`)
    return
  }
  if (await request(keyLocation) !== INDEXNOW_KEY) throw new Error(`${keyLocation}: key file content mismatch`)
  await request(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation, urlList }),
  })
  console.log(`Submitted ${urlList.length} URLs to IndexNow`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`::warning::${error.message}`)
    process.exit(1)
  })
}
