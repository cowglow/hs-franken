import type { Category } from './categories'
import type { PublicEvent } from './reduce'
import { SOURCE_URL } from './source'

/** The source has no end times, so calendar entries get this assumed length. */
export const DEFAULT_MINUTES = 90

export const escapeXml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const escapeIcs = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n')

/** RFC 5545: lines hold at most 75 octets; continuation lines start with a space. */
export function foldLine(line: string): string {
  const out: string[] = []
  let current = ''
  for (const char of line) {
    if (Buffer.byteLength(current + char) > 75) {
      out.push(current)
      current = ' '
    }
    current += char
  }
  return [...out, current].join('\r\n')
}

const TIMEZONE = `BEGIN:VTIMEZONE
TZID:Europe/Berlin
BEGIN:DAYLIGHT
TZOFFSETFROM:+0100
TZOFFSETTO:+0200
TZNAME:CEST
DTSTART:19700329T020000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU
END:DAYLIGHT
BEGIN:STANDARD
TZOFFSETFROM:+0200
TZOFFSETTO:+0100
TZNAME:CET
DTSTART:19701025T030000
RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU
END:STANDARD
END:VTIMEZONE`.split('\n')

const label = (demo: boolean) => (demo ? '[Demo] ' : '')

export function toIcs(category: Category, events: PublicEvent[], now: Date, demo: boolean): string {
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, '')
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//hs-franken-feeds//DE',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcs(label(demo) + category.name)}`,
    'X-WR-TIMEZONE:Europe/Berlin',
    'REFRESH-INTERVAL;VALUE=DURATION:PT12H',
    'X-PUBLISHED-TTL:PT12H',
    ...TIMEZONE,
    ...events.flatMap((e) => [
      'BEGIN:VEVENT',
      `UID:${e.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Europe/Berlin:${e.date.replace(/-/g, '')}T${e.time.replace(':', '')}00`,
      `DURATION:PT${DEFAULT_MINUTES}M`,
      `SUMMARY:${escapeIcs(`${label(demo)}${e.type} (${e.scope})`)}`,
      `DESCRIPTION:${escapeIcs(`Ort und Details im Originalkalender: ${SOURCE_URL}\nDie Dauer ist geschätzt.`)}`,
      `URL:${SOURCE_URL}`,
      `CATEGORIES:${escapeIcs(e.scope)}`,
      'END:VEVENT',
    ]),
    'END:VCALENDAR',
  ]
  return lines.map(foldLine).join('\r\n') + '\r\n'
}

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat('de-DE', { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))

export function toRss(category: Category, events: PublicEvent[], siteUrl: string, now: Date, demo: boolean): string {
  const items = events.map((e) => `    <item>
      <title>${escapeXml(`${label(demo)}${formatDate(e.date)}, ${e.time} Uhr: ${e.type} (${e.scope})`)}</title>
      <link>${SOURCE_URL}</link>
      <guid isPermaLink="false">${e.uid}</guid>
      <category>${escapeXml(e.scope)}</category>
    </item>`)
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(label(demo) + category.name)}</title>
    <link>${escapeXml(siteUrl)}/</link>
    <atom:link href="${escapeXml(siteUrl)}/feeds/${category.slug}.xml" rel="self" type="application/rss+xml"/>
    <description>Termine ohne persönliche Angaben</description>
    <language>de-de</language>
    <lastBuildDate>${now.toUTCString()}</lastBuildDate>
${items.join('\n')}
  </channel>
</rss>
`
}
