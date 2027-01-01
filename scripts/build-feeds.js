// Writes the calendar files to public/feeds/. Run with: npm run feeds
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { CATEGORIES } from './categories.js'
import { demoLists } from './demo.js'
import { toIcs, toRss } from './feeds.js'
import { reduceEvents } from './reduce.js'
import { fetchLists } from './source.js'

const SITE_URL = 'https://cowglow.github.io/hs-franken'
const OUT = new URL('../public/feeds/', import.meta.url)

try {
  const demo = process.env.FEED_MODE !== 'live'
  const now = new Date()
  const events = reduceEvents(demo ? demoLists(now) : await fetchLists())

  const files = new Map([['events.json', JSON.stringify({ demo, events })]])
  for (const category of CATEGORIES) {
    const own = events.filter((event) => event.feeds.includes(category.slug))
    files.set(`${category.slug}.ics`, toIcs(category, own, now, demo))
    files.set(`${category.slug}.xml`, toRss(category, own, SITE_URL, now, demo))
    console.log(`${category.slug}: ${own.length} events`)
  }

  await rm(OUT, { recursive: true, force: true })
  await mkdir(OUT, { recursive: true })
  for (const [name, content] of files) await writeFile(new URL(name, OUT), content)
  console.log(`Wrote ${files.size} files to public/feeds/ (${demo ? 'demo' : 'live'} data)`)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
