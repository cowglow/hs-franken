import { CATEGORIES } from './categories'
import { DEFAULT_MINUTES, escapeXml, formatDate } from './feeds'
import type { PublicEvent } from './reduce'
import { SOURCE_URL } from './source'

export function toPage(events: PublicEvent[], siteUrl: string, now: Date, demo: boolean, repoUrl = ''): string {
  const webcal = siteUrl.replace(/^https?:/, 'webcal:')
  const updated = new Intl.DateTimeFormat('de-DE', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Berlin' }).format(now)
  const feeds = CATEGORIES.map((c) => `
        <li>
          <h3>${c.name}</h3>
          <p><a class="button" href="${webcal}/feeds/${c.slug}.ics" aria-label="${c.name} abonnieren">Abonnieren</a>
          <a href="feeds/${c.slug}.ics" aria-label="ICS-Adresse für ${c.name}">ICS</a>
          <a href="feeds/${c.slug}.xml" aria-label="RSS-Feed für ${c.name}">RSS</a></p>
        </li>`).join('')
  const days = new Map<string, PublicEvent[]>()
  for (const e of events) days.set(e.date, [...(days.get(e.date) ?? []), e])
  const list = [...days].map(([date, items]) => `
      <section class="day">
        <h3><time datetime="${date}">${formatDate(date)}</time></h3>
        <ul>${items.map((e) => `
          <li data-feeds="${e.feeds.join(' ')}"><time datetime="${date}T${e.time}">${e.time}</time> ${escapeXml(e.type)} <span>${escapeXml(e.scope)}</span></li>`).join('')}
        </ul>
      </section>`).join('')

  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Kalender-Abos für die HS Franken (Prototyp)</title>
<link rel="stylesheet" href="style.css">
<script src="filter.js" defer></script>
</head>
<body>
<header>
  <p class="tag">Prototyp</p>
  <h1>Kalender-Abos für die HS Franken</h1>
  <p>Termine einmal abonnieren und Änderungen automatisch im eigenen Kalender sehen.</p>
</header>
<main>
  ${demo ? '<p class="notice"><strong>Demo mit erfundenen Terminen.</strong> Echte Termine erscheinen erst nach Freigabe durch die Verantwortlichen des Kalenders.</p>' : ''}
  <section aria-labelledby="abo">
    <h2 id="abo">Abonnieren</h2>
    <p>Jedes Abo enthält auch die übergeordneten Termine, zum Beispiel die der Hauptstelle.</p>
    <ul class="feeds">${feeds}
    </ul>
    <details>
      <summary>Anleitung für iPhone, Google und Outlook</summary>
      <ul>
        <li><strong>iPhone und Mac:</strong> auf „Abonnieren“ tippen und bestätigen.</li>
        <li><strong>Google Kalender (am Computer):</strong> die ICS-Adresse kopieren und unter „Weitere Kalender“ über „Per URL“ hinzufügen.</li>
        <li><strong>Outlook:</strong> die ICS-Adresse kopieren und beim Hinzufügen eines Kalenders „Aus dem Internet“ wählen.</li>
      </ul>
      <p>Wie oft ein Kalender nach Änderungen sieht, entscheidet das jeweilige Programm. Das kann bis zu einem Tag oder länger dauern.</p>
    </details>
  </section>
  <section aria-labelledby="termine">
    <h2 id="termine">Termine</h2>
    <p><label for="filter">Anzeigen für</label>
    <select id="filter">${CATEGORIES.map((c) => `<option value="${c.slug}">${c.name}</option>`).join('')}</select></p>
    ${list}
  </section>
  <section aria-labelledby="daten">
    <h2 id="daten">Welche Daten hier stehen</h2>
    <p>Veröffentlicht werden nur Datum, Uhrzeit, Art der Aktivität und die zuständige Gruppe. Namen, Orte, Adressen, Telefonnummern und Freitexte werden nicht übernommen. Ort und Details stehen im <a href="${SOURCE_URL}">Originalkalender</a>.</p>
    <p>Der Originalkalender kennt keine Endzeiten. Im Abo dauert deshalb jeder Termin ${DEFAULT_MINUTES} Minuten.</p>
  </section>
  <section aria-labelledby="projekt">
    <h2 id="projekt">Über das Projekt</h2>
    <p>Dieser Prototyp zeigt, wie sich der bestehende Kalender mit digitalen Werkzeugen verbinden lässt. Er ist eine private Initiative und kein offizielles Angebot der SGI-D.</p>
    <ol>
      <li><strong>Bestandsaufnahme:</strong> abgeschlossen</li>
      <li><strong>Prototyp für ICS und RSS:</strong> ${demo ? 'mit Demodaten zum Ausprobieren' : 'mit echten Terminen in Erprobung'}</li>
      <li><strong>Automatische Aktualisierung:</strong> ${demo ? 'vorbereitet, wartet auf Freigabe' : 'aktiv'}</li>
      <li><strong>Modernisierung des Originalkalenders:</strong> Vorschlag in Abstimmung</li>
    </ol>
    ${repoUrl ? `<h3>Mitmachen</h3>
    <p>Alle sind eingeladen, sich zu beteiligen: <a href="${escapeXml(repoUrl)}/blob/main/docs/findings-de.md">Ergebnisse und Vorschlag lesen</a>, <a href="${escapeXml(repoUrl)}/issues">Ideen und Fragen einbringen</a> oder <a href="${escapeXml(repoUrl)}">am Code mitarbeiten</a>.</p>` : ''}
  </section>
</main>
<footer><p>Stand: <time datetime="${now.toISOString()}">${updated}</time></p></footer>
</body>
</html>
`
}

export const FILTER_JS = `const select = document.getElementById('filter')
const apply = () => {
  for (const day of document.querySelectorAll('.day')) {
    let visible = 0
    for (const item of day.querySelectorAll('li')) {
      item.hidden = !item.dataset.feeds.split(' ').includes(select.value)
      if (!item.hidden) visible++
    }
    day.hidden = visible === 0
  }
}
select.addEventListener('change', apply)
apply()
`

export const STYLE_CSS = `:root { color-scheme: light dark; --bg: #fff; --fg: #1d2433; --muted: #566074; --line: #d9dee8; --accent: #1f4fa3; --on-accent: #fff; --note: #fff4d6; }
@media (prefers-color-scheme: dark) { :root { --bg: #141821; --fg: #e8ebf2; --muted: #a5aec0; --line: #333b4b; --accent: #9dbcf5; --on-accent: #141821; --note: #3a3118; } }
* { box-sizing: border-box; }
body { margin: 0 auto; max-width: 56rem; padding: 2rem 1rem; background: var(--bg); color: var(--fg); font: 1rem/1.6 system-ui, sans-serif; }
h1 { line-height: 1.2; margin: 0; }
h2 { margin-top: 3rem; }
h3 { font-size: 1rem; margin: 0 0 .25rem; }
a { color: var(--accent); }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.tag { color: var(--muted); font-weight: 600; margin: 0; }
.notice { background: var(--note); padding: 1rem; border-radius: .5rem; }
.feeds { list-style: none; padding: 0; display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr)); }
.feeds li { border: 1px solid var(--line); border-radius: .5rem; padding: 1rem; }
.feeds p { margin: .5rem 0 0; display: flex; gap: 1rem; align-items: center; }
.button { background: var(--accent); color: var(--on-accent); padding: .4rem .9rem; border-radius: .4rem; text-decoration: none; }
select { font: inherit; padding: .4rem; max-width: 100%; }
.day { border-top: 1px solid var(--line); padding: .75rem 0; }
.day ul { list-style: none; margin: 0; padding: 0; }
.day li span, footer { color: var(--muted); }
`
