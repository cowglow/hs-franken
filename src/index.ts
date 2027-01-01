import { mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { CATEGORIES } from './categories'
import { demoLists } from './demo'
import { toIcs, toRss } from './feeds'
import { FILTER_JS, STYLE_CSS, toPage } from './page'
import { reduceEvents } from './reduce'
import { fetchLists } from './source'

async function main() {
  const demo = process.env.FEED_MODE !== 'live'
  const siteUrl = (process.env.SITE_URL || 'http://localhost:8080').replace(/\/+$/, '')
  const now = new Date()
  const events = reduceEvents(demo ? demoLists(now) : await fetchLists())

  const files = new Map<string, string>([
    ['index.html', toPage(events, siteUrl, now, demo, process.env.REPO_URL)],
    ['style.css', STYLE_CSS],
    ['filter.js', FILTER_JS],
  ])
  for (const c of CATEGORIES) {
    const own = events.filter((e) => e.feeds.includes(c.slug))
    files.set(`feeds/${c.slug}.ics`, toIcs(c, own, now, demo))
    files.set(`feeds/${c.slug}.xml`, toRss(c, own, siteUrl, now, demo))
    console.log(`${c.slug}: ${own.length} events`)
  }

  await rm('site', { recursive: true, force: true })
  await mkdir('site/feeds', { recursive: true })
  for (const [name, content] of files) await writeFile(join('site', name), content)
  console.log(`Wrote ${files.size} files to site/ (${demo ? 'demo' : 'live'} data)`)
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : 'Unknown error')
  process.exitCode = 1
})
