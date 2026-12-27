// Every page of the sitemap must keep the look Dan set on 2026-12-25 and 2026-12-27 (AGENTS.md, "Look of the site").
const workers = 6
const phones = [320, 390]

// Pages with their own art direction: only the layout rules apply.
const ownDesign = /^\/(ru|en)\/blog\/bot-revolution\/$/

function readLook() {
  const name = (element) => element.tagName.toLowerCase() + (element.classList[0] ? `.${element.classList[0]}` : '')
  const ownText = (element) => [...element.childNodes].filter((node) => node.nodeType === 3).map((node) => node.textContent).join('').trim()
  const visible = [...document.body.querySelectorAll('*')].filter((element) => element.getClientRects().length > 0 && !element.closest('svg'))
  const interfaceText = visible.filter((element) => ownText(element) && !element.closest('#article-content, pre, code'))
  // Titles, card subtitles and chat answers are an author's words: «Pro | Max» is fine there.
  const labelText = interfaceText.filter((element) => !element.closest('h1, .article-preview-card :is(h2, p), .answer, .body, .list'))
  const find = (elements, test) => [...new Set(elements.filter((element) => test(element, getComputedStyle(element))).map(name))]
  const borders = (style) => ['Top', 'Right', 'Bottom', 'Left'].map((side) => parseFloat(style[`border${side}Width`]))
  // Text to copy, the camera's date stamp on the chat photo, an agent's answer in the MCP demo.
  const machineText = 'kbd, samp, button, textarea, .osd, .a a'
  const titles = [...document.querySelectorAll('.article-preview-card h2')].map((title) => title.textContent)
  return {
    empty: !document.querySelector('h1') || document.body.innerText.trim().length < 300,
    unstyled: document.styleSheets.length === 0,
    lists: [...new Set([...document.querySelectorAll('.article-preview-card')].map((card) => card.parentElement))].map((list) => ({
      name: name(list),
      home: list.matches('.home-latest-section'),
      cards: [...new Set([...list.children].map((card) => [...card.children].slice(1).map((part) => part.tagName.toLowerCase()).join(' + ')))],
    })),
    tooWide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    labels: {
      'the same card twice': titles.filter((title, index) => titles.indexOf(title) !== index),
      'all caps': find(visible, (element, style) => ownText(element) && style.textTransform === 'uppercase'),
      'box with a border': find(visible, (element, style) => !element.matches('hr, input, textarea, button, .site-header-cta') && borders(style).every((width) => width > 0)),
      'left border as an accent': find(visible, (element, style) => borders(style)[3] > 0 && borders(style)[1] === 0),
      'shadow or glow': find(visible, (element, style) => style.boxShadow !== 'none'),
      'badge or label above a title': find(visible, (element) => element.matches('[class*="badge"], [class*="eyebrow"], [class*="kicker"]')),
      'words joined with · or |': find(labelText, (element) => /\s[·|](\s|$)|^[·|]$/.test(ownText(element))),
      'number like 01': find(labelText, (element) => /^0\d$/.test(ownText(element))),
      'monospace outside code': find(interfaceText, (element, style) => /mono/i.test(style.fontFamily) && !element.matches(machineText)),
      'Russian heading on an English page': document.documentElement.lang === 'en' ? find(visible, (element) => element.matches('h1, h2') && /[а-яё]/i.test(element.textContent)) : [],
    },
  }
}

function lookIssues(route, width, look) {
  const issues = []
  if (look.empty) issues.push('no h1 or almost no text')
  if (look.unstyled) issues.push('no styles')
  if (/^\/(en\/)?$/.test(route) && !look.lists.some(({ home }) => home)) issues.push('no list of latest articles')
  for (const { name, home, cards } of look.lists) {
    if (cards.length > 1) issues.push(`cards in ${name} differ: ${cards.join(' | ')}`)
    if (home && cards.some((card) => card !== 'img + h2 + time')) issues.push(`a home card is a picture, a title and a date, got ${cards.join(' | ')}`)
  }
  if (look.tooWide > 0) issues.push(`content is ${look.tooWide}px wider than a ${width}px phone`)
  if (!ownDesign.test(route)) {
    for (const [rule, found] of Object.entries(look.labels)) if (found.length) issues.push(`${rule}: ${found.join(', ')}`)
  }
  return issues
}

export async function checkDesign(browser, baseUrl) {
  const sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text()
  const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname)
  if (!routes.length) throw new Error('design: sitemap has no pages')
  const queue = [...routes]
  const failures = new Set()
  await Promise.all(Array.from({ length: workers }, async () => {
    const page = await browser.newPage({ viewport: { width: phones[0], height: 844 } })
    await page.route((url) => url.origin !== new URL(baseUrl).origin, (route) => route.abort())
    for (let route = queue.shift(); route; route = queue.shift()) {
      try {
        // networkidle: the post map draws its labels after `load`.
        await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle', timeout: 30000 })
        for (const width of phones) {
          await page.setViewportSize({ width, height: 844 })
          for (const issue of lookIssues(route, width, await page.evaluate(readLook))) failures.add(`FAIL design ${route} :: ${issue}`)
        }
      } catch (error) {
        failures.add(`FAIL design ${route} :: did not open: ${error.message.split('\n')[0]}`)
      }
    }
    await page.close()
  }))
  console.log(failures.size ? [...failures].sort().join('\n') : `OK design ${routes.length} pages`)
  return failures.size === 0
}
