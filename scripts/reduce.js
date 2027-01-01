import { createHash } from 'node:crypto'
import { CATEGORIES } from './categories.js'

/**
 * Turns raw events into the only data that may be published: uid, date, time, type, scope and feeds.
 * Every text comes from a fixed list in this repo.
 */

const TYPES = [
  [/kosen\W*rufu\W*gongyo/i, 'Kosen-Rufu-Gongyo'],
  [/gongyo/i, 'Gongyo'],
  [/daimoku/i, 'Daimoku'],
  [/studi|gosho/i, 'Studium'],
  [/gäste|gastversammlung/i, 'Gästeversammlung'],
  [/diskussion|gespräch|zadankai/i, 'Gesprächsversammlung'],
  [/planung|leitung|verantwortlich/i, 'Planungstreffen'],
]
export const FALLBACK_TYPE = 'Aktivität'

export const genericType = (title) => TYPES.find(([pattern]) => pattern.test(title))?.[1] ?? FALLBACK_TYPE

/** Higher-level events also appear under every district, so the scope follows from where an event is listed. */
export function scopeOf(codes) {
  const listed = CATEGORIES.filter((c) => codes.has(c.code))
  const districts = listed.filter((c) => c.level === 'bezirk')
  const regions = listed.filter((c) => c.level === 'bereich')
  if (regions.length === 1) return districts.length === 1 ? districts[0] : regions[0]
  return CATEGORIES[0]
}

export function reduceEvents(lists) {
  const merged = new Map()
  for (const [code, events] of lists) {
    const seen = new Map()
    for (const raw of events) {
      const base = JSON.stringify([raw.date, raw.time, raw.title, raw.place])
      const n = seen.get(base) ?? 0
      seen.set(base, n + 1)
      const entry = merged.get(`${base}#${n}`) ?? { raw, codes: new Set() }
      entry.codes.add(code)
      merged.set(`${base}#${n}`, entry)
    }
  }

  const used = new Map()
  return [...merged.values()]
    .map(({ raw, codes }) => ({ raw, codes, type: genericType(raw.title), scope: scopeOf(codes) }))
    .sort((a, b) =>
      `${a.raw.date}${a.raw.time}${a.scope.slug}`.localeCompare(`${b.raw.date}${b.raw.time}${b.scope.slug}`),
    )
    .map(({ raw, codes, type, scope }) => {
      // Built from public fields only, so the UID reveals nothing about the original entry.
      const base = [raw.date, raw.time, scope.slug, type].join('|')
      const n = used.get(base) ?? 0
      used.set(base, n + 1)
      const uid = createHash('sha256').update(`${base}|${n}`).digest('hex').slice(0, 24) + '@hs-franken-feeds'
      const feeds = CATEGORIES.filter((c) => codes.has(c.code)).map((c) => c.slug)
      return { uid, date: raw.date, time: raw.time, type, scope: scope.name, feeds }
    })
}
