import { escapeXml } from './feeds'
import { DEMO_NOTICE, type Imprint, type Layout } from './page'
import { SOURCE_URL } from './source'

export function toProjectPage(demo: boolean, repoUrl: string, layout: Layout): string {
  const doc = (path: string, text: string) => (repoUrl ? `<a href="${escapeXml(repoUrl)}/blob/main/${path}">${text}</a>` : text)
  return layout('index.html', 'Vom Webkalender zum offenen Datenformat', `
  <p class="subtitle">Eine Fallstudie zur Modernisierung des Veranstaltungskalenders der Hauptstelle Franken</p>
  <section class="abstract" aria-labelledby="zusammenfassung">
    <h2 id="zusammenfassung">Zusammenfassung</h2>
    <p>Viele Gemeinschaften pflegen ihre Termine in gewachsenen Webanwendungen, die sich nicht mit heutigen Kalenderprogrammen verbinden lassen. Dieses Projekt untersucht am Beispiel eines bestehenden Kalenders, wie sich Termine ohne Eingriff in das Originalsystem in offene Formate (ICS und RSS) überführen lassen, ohne persönliche Angaben weiterzugeben. Ein Prototyp las in einer Stichprobe alle 51 Termine aus und ordnete sie neun Gruppen zu.</p>
  </section>
  <section aria-labelledby="fragen">
    <h2 id="fragen">1. Forschungsfragen</h2>
    <ol>
      <li>Lassen sich die Termine zuverlässig maschinell auslesen, obwohl es keine Schnittstelle gibt?</li>
      <li>Wie viel Information bleibt nützlich, wenn alle persönlichen Angaben entfallen?</li>
      <li>Welche Änderungen am Originalsystem würden Mitgliedern und Verantwortlichen am meisten helfen?</li>
    </ol>
  </section>
  <section aria-labelledby="methode">
    <h2 id="methode">2. Methode</h2>
    <p>Grundlage ist eine einmalige Bestandsaufnahme vom 1. Januar 2027. Betrachtet wurden die Listenansichten, deren HTML-Struktur und das Eingabeformular aus Sicht einer Bezirksleitung. Zugang zu Server oder Quellcode bestand nicht, Sicherheitstests fanden nicht statt.</p>
    <p>Der Prototyp liest die neun Filteransichten des Kalenders und leitet aus ihnen ab, zu welcher Gruppe ein Termin gehört. Danach reduziert er jeden Termin auf Datum, Uhrzeit, Art der Aktivität und Gruppe. Die Art stammt immer aus einer festen Liste. Unbekannte Titel werden zu „Aktivität“.</p>
  </section>
  <section aria-labelledby="ergebnisse">
    <h2 id="ergebnisse">3. Ergebnisse</h2>
    <div class="scroll"><table>
      <caption>Tabelle 1: Beobachtungen in der Stichprobe (51 Termine, 1. Januar 2027)</caption>
      <thead><tr><th scope="col">Merkmal</th><th scope="col">Ergebnis</th></tr></thead>
      <tbody>
        <tr><td>Vollständig ausgelesene Termine</td><td>51 von 51</td></tr>
        <tr><td>Termine mit erkannter Art der Aktivität</td><td>34 von 51</td></tr>
        <tr><td>Maschinenlesbare Datumsangaben im Original</td><td>keine</td></tr>
        <tr><td>Termine mit eigener Kennung oder eigenem Link</td><td>keine</td></tr>
        <tr><td>Termine mit Endzeit in einem eigenen Feld</td><td>keine</td></tr>
        <tr><td>Gefundene Kalender-Feeds oder Schnittstellen</td><td>keine</td></tr>
      </tbody>
    </table></div>
    <p>Das Auslesen ist möglich, hängt aber von der Seitenstruktur ab: Ändert sie sich, muss der Prototyp angepasst werden. Auch reduzierte Termine zeigen, wann welche Gruppe zusammenkommt. Für Ort und Details bleibt der <a href="${SOURCE_URL}">Originalkalender</a> nötig.</p>
    <p>Alle Befunde und der Vorschlag zur Modernisierung stehen im ${doc('docs/findings-de.md', 'ausführlichen Bericht')} (${doc('docs/findings-en.md', 'englische Fassung')}).</p>
  </section>
  <section aria-labelledby="prototyp">
    <h2 id="prototyp">4. Prototyp</h2>
    ${demo ? DEMO_NOTICE : ''}
    <p>Neun Abos für Hauptstelle, Bereiche und Bezirke lassen sich im eigenen Kalender ausprobieren.</p>
    <p><a class="button" href="kalender.html">Prototyp öffnen</a></p>
  </section>
  <section aria-labelledby="grenzen">
    <h2 id="grenzen">5. Grenzen der Untersuchung</h2>
    <ul>
      <li>Die Stichprobe stammt von einem einzigen Tag und einem einzigen Kalender.</li>
      <li>12 der 51 Termine wurden im Rahmen des Projekts selbst angelegt und folgen demselben Muster.</li>
      <li>Die Dauer der Termine ist geschätzt, weil das Original keine Endzeiten kennt.</li>
      <li>Eine Befragung von Mitgliedern oder Verantwortlichen steht noch aus.</li>
      <li>Die Autoren sind selbst Teil der untersuchten Gemeinschaft.</li>
    </ul>
  </section>
  <section aria-labelledby="ausblick">
    <h2 id="ausblick">6. Nächste Schritte</h2>
    <ol>
      <li>Abos mit Demo-Terminen in verschiedenen Kalenderprogrammen testen</li>
      <li>Rückmeldungen von Mitgliedern und Verantwortlichen sammeln</li>
      <li>Nach Freigabe mit echten, reduzierten Terminen erproben</li>
      <li>Vorschlag zur Modernisierung mit der IT abstimmen</li>
    </ol>
  </section>
  <section aria-labelledby="mitmachen">
    <h2 id="mitmachen">7. Mitwirken und nachvollziehen</h2>
    <p>Quellcode, Tests und Bericht sind öffentlich, damit sich die Ergebnisse prüfen lassen. ${repoUrl ? `Fragen, Kritik und Ideen sind <a href="${escapeXml(repoUrl)}/issues">als Issue willkommen</a>.` : ''} Bitte dort keine echten Kalendereinträge oder persönlichen Angaben veröffentlichen.</p>
    <p><strong>Zitiervorschlag:</strong> Kalenderprojekt HS Franken (2027): <cite>Vom Webkalender zum offenen Datenformat. Eine Fallstudie zur Modernisierung des Veranstaltungskalenders der Hauptstelle Franken.</cite> Arbeitsstand.</p>
  </section>
  <section aria-labelledby="quellen">
    <h2 id="quellen">Technische Grundlagen</h2>
    <ul>
      <li><a href="https://www.rfc-editor.org/rfc/rfc5545">RFC 5545: iCalendar (ICS)</a></li>
      <li><a href="https://www.rssboard.org/rss-specification">RSS 2.0 Specification</a></li>
      <li><a href="https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-time-element">HTML Standard: das Element „time“</a></li>
    </ul>
  </section>`)
}

const contact = (i: Imprint) =>
  `<address>${[i.name, ...i.address.split(/\s*[;\n]\s*/)].map(escapeXml).join('<br>')}<br>E-Mail: <a href="mailto:${escapeXml(i.email)}">${escapeXml(i.email)}</a></address>`

export const toImprintPage = (i: Imprint, layout: Layout): string => layout('impressum.html', 'Impressum', `
  <section>
    <h2>Angaben gemäß § 5 DDG</h2>
    ${contact(i)}
    <h2>Verantwortlich für den Inhalt</h2>
    <p>${escapeXml(i.name)}, Anschrift wie oben</p>
    <h2>Hinweis</h2>
    <p>Dies ist ein privates, ehrenamtliches Projekt ohne kommerzielle Absicht und kein offizielles Angebot der SGI-D.</p>
  </section>`)

export const toPrivacyPage = (i: Imprint, demo: boolean, layout: Layout): string => layout('datenschutz.html', 'Datenschutz', `
  <section>
    <h2>Verantwortlich</h2>
    ${contact(i)}
    <h2>Besuch der Seite und Abruf der Abos</h2>
    <p>Die Seite liegt bei GitHub Pages, einem Dienst von GitHub. Beim Aufruf wird technisch bedingt die IP-Adresse übertragen. GitHub speichert sie nach eigenen Angaben zu Sicherheitszwecken. Dabei können Daten in die USA übermittelt werden. Das Projekt selbst hat keinen Zugriff auf diese Protokolle.</p>
    <p>Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO. Das berechtigte Interesse liegt in der sicheren und zuverlässigen Bereitstellung der Seite. Mehr dazu in der <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.</p>
    <p>Wer ein Abo nutzt, lässt das eigene Kalenderprogramm oder dessen Anbieter die Datei regelmäßig abrufen. Dafür gelten die Bestimmungen des jeweiligen Anbieters.</p>
    <h2>Keine Cookies, keine Auswertung</h2>
    <p>Das Projekt setzt keine Cookies, wertet kein Nutzungsverhalten aus und bindet keine Inhalte anderer Anbieter ein.</p>
    <h2>Inhalte des Kalenders</h2>
    <p>${demo ? 'Derzeit werden ausschließlich erfundene Termine gezeigt.' : 'Aus dem Originalkalender werden nur Datum, Uhrzeit, Art der Aktivität und Gruppe veröffentlicht. Namen, Orte, Kontaktdaten und Freitexte werden nicht übernommen und nicht gespeichert.'}</p>
    <h2>Kontakt und Mitarbeit</h2>
    <p>Bei einer E-Mail werden die Angaben nur zur Bearbeitung der Anfrage verwendet und gelöscht, sobald sie dafür nicht mehr nötig sind. Beiträge auf GitHub sind öffentlich. Dort gelten die Bestimmungen von GitHub.</p>
    <h2>Rechte</h2>
    <p>Betroffene haben nach der DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit sowie das Recht, der Verarbeitung zu widersprechen. Außerdem ist eine Beschwerde bei einer Datenschutzaufsichtsbehörde möglich, in Bayern beim <a href="https://www.lda.bayern.de/">Bayerischen Landesamt für Datenschutzaufsicht</a>.</p>
  </section>`)
