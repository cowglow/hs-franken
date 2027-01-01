# Kalender-Abos für die HS Franken

Prototyp, der den bestehenden Veranstaltungskalender der Hauptstelle Franken als Kalender-Abo (ICS) und RSS-Feed bereitstellt. Private Initiative, kein offizielles Angebot der SGI-D.

*English: a prototype that turns an existing event calendar into ICS and RSS subscriptions. See the [findings in English](docs/findings-en.md).*

## Stand

Der Prototyp startet mit **erfundenen Demo-Terminen**. Echte Termine folgen erst nach Freigabe durch die Verantwortlichen des Kalenders.

- [Ergebnisse und Vorschlag zur Modernisierung](docs/findings-de.md)

## Mitmachen

Ideen, Fragen und Fehler gerne als Issue, Änderungen als Pull Request. Programmierkenntnisse sind nicht nötig: Auch Rückmeldungen zu Texten, Bedienung und fehlenden Funktionen helfen.

**Bitte beachten:**

- Keine echten Kalendereinträge, Namen, Adressen, Telefonnummern oder Screenshots davon in Issues, Code oder Tests.
- Sicherheitsprobleme des Originalkalenders nicht öffentlich melden, sondern direkt den dort genannten Verantwortlichen.

## Datenschutz

Veröffentlicht werden nur Datum, Uhrzeit, eine allgemeine Art der Aktivität und die zuständige Gruppe. Alle Texte dafür stammen aus festen Listen in diesem Projekt (`scripts/reduce.js`).

## Dateien

| Was | Datei |
|---|---|
| Projektseite | `public/index.html` |
| Kalender-Abos | `public/kalender.html` |
| Impressum und Datenschutz | `public/impressum.html`, `public/datenschutz.html` |
| Gestaltung | `public/style.css` |
| Terminliste und Filter (optional, per JavaScript) | `public/kalender.js` |
| Erzeugung der Kalenderdateien | `scripts/` |

Die Seiten sind einfaches HTML und lassen sich direkt bearbeiten. `{{IMPRINT_NAME}}` und ähnliche Platzhalter bitte stehen lassen: Sie werden erst beim Veröffentlichen ersetzt.

## Entwicklung

Benötigt Node.js 26.

```sh
npm install
npm start       # Demo-Termine erzeugen und Seite lokal anzeigen
npm test        # Tests ausführen
```

Jede Änderung auf `main` wird automatisch veröffentlicht. Zusätzlich aktualisiert eine GitHub Action die Termine zweimal täglich.
