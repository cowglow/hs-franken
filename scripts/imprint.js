// Runs only on GitHub, on a temporary copy of the site: fills the contact details into the legal pages.
// Without details, it leaves out both pages and the links to them.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { escapeXml } from './feeds.js'

const PUBLIC = new URL('../public/', import.meta.url)
const { CI, IMPRINT_NAME, IMPRINT_ADDRESS, IMPRINT_EMAIL } = process.env
const details = { IMPRINT_NAME, IMPRINT_ADDRESS, IMPRINT_EMAIL }
const set = Object.values(details).filter(Boolean).length

async function edit(page, change) {
  const file = new URL(page, PUBLIC)
  await writeFile(file, change(await readFile(file, 'utf8')))
}

if (!CI) {
  console.error('This script changes files in public/ and only runs on GitHub.')
  process.exitCode = 1
} else if (set === 3) {
  for (const page of ['impressum.html', 'datenschutz.html']) {
    await edit(page, (html) =>
      html.replace(/\{\{(\w+)\}\}/g, (_, name) =>
        details[name]
          .split(/\s*;\s*/)
          .map(escapeXml)
          .join('<br>'),
      ),
    )
  }
  console.log('Legal pages filled in')
} else if (set === 0) {
  for (const page of ['impressum.html', 'datenschutz.html']) await rm(new URL(page, PUBLIC))
  for (const page of ['index.html', 'kalender.html']) {
    await edit(page, (html) => html.replace(/.*data-imprint-links.*\n/, ''))
  }
  console.log('No contact details set: legal pages left out')
} else {
  console.error('Set all of IMPRINT_NAME, IMPRINT_ADDRESS and IMPRINT_EMAIL, or none')
  process.exitCode = 1
}
