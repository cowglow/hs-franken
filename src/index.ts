import { mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { CATEGORIES } from './categories'
import { demoLists } from './demo'
import { toIcs, toRss } from './feeds'
import { createLayout, FILTER_JS, STYLE_CSS, toCalendarPage, type Imprint } from './page'
import { toImprintPage, toPrivacyPage, toProjectPage } from './project'
import { reduceEvents } from './reduce'
import { fetchLists } from './source'

/** All or nothing: an incomplete imprint must not be published. */
function readImprint(): Imprint | undefined {
  const { IMPRINT_NAME: name, IMPRINT_ADDRESS: address, IMPRINT_EMAIL: email } = process.env
  if (name && address && email) return { name, address, email }
  if (name || address || email) throw new Error('Set all of IMPRINT_NAME, IMPRINT_ADDRESS and IMPRINT_EMAIL, or none')
  return undefined
}

async function main() {
  const demo = process.env.FEED_MODE !== 'live'
  const siteUrl = (process.env.SITE_URL || 'http://localhost:8080').replace(/\/+$/, '')
  const now = new Date()
  const events = reduceEvents(demo ? demoLists(now) : await fetchLists())

  const repoUrl = process.env.REPO_URL ?? ''
  const imprint = readImprint()
  const layout = createLayout(now, !!imprint, repoUrl)

  const files = new Map<string, string>([
    ['index.html', toProjectPage(demo, repoUrl, layout)],
    ['kalender.html', toCalendarPage(events, siteUrl, demo, layout)],
    ['style.css', STYLE_CSS],
    ['filter.js', FILTER_JS],
  ])
  if (imprint) {
    files.set('impressum.html', toImprintPage(imprint, layout))
    files.set('datenschutz.html', toPrivacyPage(imprint, demo, layout))
  }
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
