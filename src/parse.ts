import { parse, type HTMLElement } from 'node-html-parser'

/** An event as shown on the source site. May contain personal data: keep in memory only. */
export interface RawEvent {
  date: string // YYYY-MM-DD
  time: string // HH:MM
  title: string
  place: string
}

const MONTHS = ['jan', 'feb', 'mär', 'apr', 'mai', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dez']
const clean = (s: string) => s.replace(/\s+/g, ' ').trim()

export function parseGermanDate(text: string): string {
  const m = /(\d{1,2})\.\s*(\p{L}+)\.?\s*(\d{4})/u.exec(text)
  const month = m ? MONTHS.indexOf(m[2].toLowerCase().slice(0, 3)) : -1
  // Error messages never quote page content, because CI logs can be public.
  if (!m || month < 0) throw new Error('Unreadable date heading')
  return `${m[3]}-${String(month + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`
}

/** Dates are <h3> elements followed by sibling div.frame events, so the last date is carried forward. */
export function parseList(html: string): RawEvent[] {
  const root = parse(html)
  const list = root.querySelector('.accordion')
  if (!list) throw new Error('Event list not found: the page structure may have changed')
  const events: RawEvent[] = []
  let date = ''
  for (const node of list.childNodes) {
    if (node.nodeType !== 1) continue
    const el = node as HTMLElement
    if (el.tagName === 'H3') date = parseGermanDate(el.text)
    else if (el.classList.contains('frame')) events.push(parseFrame(el, date))
  }
  if (events.length !== root.querySelectorAll('div.frame').length) {
    throw new Error('Some events were not read: the page structure may have changed')
  }
  return events
}

function parseFrame(frame: HTMLElement, date: string): RawEvent {
  const heading = frame.querySelector('.heading')
  const time = clean(heading?.querySelector('strong')?.text ?? '')
  if (!heading || !date || !/^\d{2}:\d{2}$/.test(time)) throw new Error('Unreadable event')
  const title = clean(heading.childNodes.filter((n) => n.nodeType === 3).map((n) => n.text).join(' '))
  const place = clean(heading.querySelector('small')?.text ?? '')
  return { date, time, title, place }
}
