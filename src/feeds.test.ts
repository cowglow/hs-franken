import assert from 'node:assert/strict'
import { test } from 'node:test'
import { CATEGORIES } from './categories'
import { demoLists } from './demo'
import { foldLine, toIcs, toRss } from './feeds'
import { createLayout, toCalendarPage } from './page'
import { parseGermanDate, parseList } from './parse'
import { reduceEvents } from './reduce'

const frame = (time: string, title: string, place: string) => `
  <div class="frame"><div class="heading no-upper fg-white bg-pink"><strong>${time}</strong> ${title}
  <small>${place}</small><small></small></div>
  <div class="content"><h4>Musterweg 1<br>01234-5678901</h4><small>(Bereich Muster)</small></div></div>`
const page = (body: string) => `<body><div class="content"><br><div class="accordion" data-role="accordion">${body}</div></div></body>`
const html = page(`<h3><strong>Heute, Sonntag, 6. Jan. 2030</strong></h3>${frame('11:00', 'Gongyo bei Erika Mustermann', 'Fam. Mustermann')}
  ${frame('19:30', 'Treffen mit Max', 'Musterweg 1')}<h3>Dienstag, 5. März 2030</h3>${frame('19:00', 'Studium', 'Online')}`)
const now = new Date('2030-01-01T00:00:00Z')

test('reads dates, several events per day and loose titles', () => {
  const events = parseList(html)
  assert.deepEqual(events.map((e) => [e.date, e.time, e.title, e.place]), [
    ['2030-01-06', '11:00', 'Gongyo bei Erika Mustermann', 'Fam. Mustermann'],
    ['2030-01-06', '19:30', 'Treffen mit Max', 'Musterweg 1'],
    ['2030-03-05', '19:00', 'Studium', 'Online'],
  ])
  assert.equal(parseGermanDate('Sonntag, 5. Sept. 2027'), '2027-09-05')
})

test('fails instead of publishing when the structure changes', () => {
  assert.throws(() => parseList('<p>Wartung</p>'))
  assert.throws(() => parseList(page(`<h3>Sonntag, 6. Jan. 2030</h3><div>${frame('11:00', 'A', 'B')}</div>`)))
  assert.throws(() => parseList(page(frame('11:00', 'A', 'B'))))
})

test('no personal data reaches any output', () => {
  const events = reduceEvents(new Map([['h-0-', parseList(html)], ['r-1-', parseList(html)], ['z-1-', parseList(html)]]))
  const c = CATEGORIES[0]
  const out = [toIcs(c, events, now, false), toRss(c, events, 'https://example.org', now, false), toCalendarPage(events, 'https://example.org', false, createLayout(now, false, ''))].join()
  for (const secret of ['Mustermann', 'Erika', 'Max', 'Musterweg', '01234']) assert.ok(!out.includes(secret), secret)
  assert.deepEqual(events.map((e) => e.type), ['Gongyo', 'Aktivität', 'Studium'])
  assert.ok(events.every((e) => e.scope === 'Bezirk Brücke'))
})

test('derives the scope from the views an event is listed in', () => {
  const scopes = new Set(reduceEvents(demoLists(now)).map((e) => e.scope))
  assert.deepEqual([...scopes].sort(), CATEGORIES.map((c) => c.name).sort())
})

test('UIDs are unique and stable, even for identical events', () => {
  const twice = page(`<h3>Sonntag, 6. Jan. 2030</h3>${frame('11:00', 'A', 'B')}${frame('11:00', 'A', 'B')}`)
  const run = () => reduceEvents(new Map([['h-0-', parseList(twice)]])).map((e) => e.uid)
  assert.equal(new Set(run()).size, 2)
  assert.deepEqual(run(), run())
})

test('ICS lines use CRLF and stay within 75 octets', () => {
  const ics = toIcs(CATEGORIES[0], reduceEvents(demoLists(now)), now, true)
  assert.ok(!/[^\r]\n/.test(ics))
  assert.ok(ics.split('\r\n').every((l) => Buffer.byteLength(l) <= 75))
  assert.equal(foldLine('ä'.repeat(60)).replace(/\r\n /g, ''), 'ä'.repeat(60))
})
