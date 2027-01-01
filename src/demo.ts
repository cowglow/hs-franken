import type { RawEvent } from './parse'

/** Invented events, so that subscriptions can be tried without using the real calendar. */
export function demoLists(now: Date): Map<string, RawEvent[]> {
  const lists = new Map<string, RawEvent[]>()
  const add = (codes: string[], date: Date, time: string, title: string) => {
    for (const code of codes) {
      const list = lists.get(code) ?? []
      list.push({ date: date.toISOString().slice(0, 10), time, title, place: 'Musterort' })
      lists.set(code, list)
    }
  }
  const nth = (offset: number, weekday: number, n: number) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + offset, 1))
    d.setUTCDate(1 + ((weekday - d.getUTCDay() + 7) % 7) + (n - 1) * 7)
    return d
  }
  const mittelfranken = ['z-1-', 'z-2-', 'z-4-']
  const regnitz = ['z-3-', 'z-5-', 'z-6-']
  for (let m = 1; m <= 4; m++) {
    add(['h-0-', 'r-1-', 'r-2-', ...mittelfranken, ...regnitz], nth(m, 6, 2), '14:00', 'Gongyo')
    add(['h-0-', 'r-1-', ...mittelfranken], nth(m, 3, 3), '19:00', 'Studium')
    add(['h-0-', 'r-2-', ...regnitz], nth(m, 4, 3), '19:00', 'Studium')
    mittelfranken.forEach((z, i) => add(['h-0-', 'r-1-', z], nth(m, 2, i + 1), '19:30', 'Gesprächsversammlung'))
    regnitz.forEach((z, i) => add(['h-0-', 'r-2-', z], nth(m, 5, i + 1), '19:30', 'Gesprächsversammlung'))
  }
  return lists
}
