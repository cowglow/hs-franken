// Progressive enhancement: adds the event list and filter to kalender.html.
// The page and all subscriptions also work without this file.

const list = document.getElementById('event-list')
const filter = document.getElementById('filter')
const longDate = new Intl.DateTimeFormat('de-DE', { dateStyle: 'full', timeZone: 'UTC' })

function element(tag, text, attributes = {}) {
  const el = document.createElement(tag)
  el.textContent = text
  for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value)
  return el
}

function show(events) {
  const visible = events.filter((event) => event.feeds.includes(filter.value))
  const days = Object.groupBy(visible, (event) => event.date)
  const sections = Object.entries(days).map(([date, items]) => {
    const section = element('section', '', { class: 'day' })
    const heading = element('h3', '')
    heading.append(element('time', longDate.format(new Date(date)), { datetime: date }))
    const ul = element('ul', '')
    for (const { time, type, scope } of items) {
      const li = element('li', '')
      li.append(element('time', time, { datetime: `${date}T${time}` }), ` ${type} `, element('span', scope))
      ul.append(li)
    }
    section.append(heading, ul)
    return section
  })
  list.replaceChildren(...(sections.length ? sections : [element('p', 'Zurzeit keine Termine.')]))
}

async function start() {
  const response = await fetch('feeds/events.json')
  if (!response.ok) throw new Error(`Status ${response.status}`)
  const { demo, events } = await response.json()
  document.getElementById('demo-notice').hidden = !demo
  filter.addEventListener('change', () => show(events))
  show(events)
  document.getElementById('filter-row').hidden = false
}

start().catch(() => {
  list.replaceChildren(
    element('p', 'Die Terminliste konnte nicht geladen werden. Die Abos oben funktionieren trotzdem.'),
  )
})
