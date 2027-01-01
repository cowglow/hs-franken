import { createHash } from 'node:crypto'
import { CATEGORIES, type Category } from './categories'
import type { RawEvent } from './parse'

/** The only event data that may be published. Every text comes from a fixed list in this repo. */
export interface PublicEvent {
  uid: string
  date: string
  time: string
  type: string
  scope: string
  /** Slugs of all feeds this event belongs to. */
  feeds: string[]
}

const TYPES: readonly [RegExp, string][] = [
  [/kosen\W*rufu\W*gongyo/i, 'Kosen-Rufu-Gongyo'],
  [/gongyo/i, 'Gongyo'],
  [/daimoku/i, 'Daimoku'],
  [/studi|gosho/i, 'Studium'],
  [/gäste|gastversammlung/i, 'Gästeversammlung'],
  [/diskussion|gespräch|zadankai/i, 'Gesprächsversammlung'],
  [/planung|leitung|verantwortlich/i, 'Planungstreffen'],
]
export const FALLBACK_TYPE = 'Aktivität'

export const genericType = (title: string): string =>
  TYPES.find(([pattern]) => pattern.test(title))?.[1] ?? FALLBACK_TYPE

/** Higher-level events also appear under every district, so the scope follows from where an event is listed. */
export function scopeOf(codes: ReadonlySet<string>): Category {
  const listed = CATEGORIES.filter((c) => codes.has(c.code))
  const districts = listed.filter((c) => c.level === 'bezirk')
  const regions = listed.filter((c) => c.level === 'bereich')
  if (regions.length === 1) return districts.length === 1 ? districts[0] : regions[0]
  return CATEGORIES[0]
}

export function reduceEvents(lists: ReadonlyMap<string, RawEvent[]>): PublicEvent[] {
  const merged = new Map<string, { raw: RawEvent; codes: Set<string> }>()
  for (const [code, events] of lists) {
    const seen = new Map<string, number>()
    for (const raw of events) {
      const base = JSON.stringify([raw.date, raw.time, raw.title, raw.place])
      const n = seen.get(base) ?? 0
      seen.set(base, n + 1)
      const entry = merged.get(`${base}#${n}`) ?? { raw, codes: new Set<string>() }
      entry.codes.add(code)
      merged.set(`${base}#${n}`, entry)
    }
  }

  const used = new Map<string, number>()
  return [...merged.values()]
    .map(({ raw, codes }) => ({ raw, codes, type: genericType(raw.title), scope: scopeOf(codes) }))
    .sort((a, b) => `${a.raw.date}${a.raw.time}${a.scope.slug}`.localeCompare(`${b.raw.date}${b.raw.time}${b.scope.slug}`))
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
