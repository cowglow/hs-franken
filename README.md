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

Veröffentlicht werden nur Datum, Uhrzeit, eine allgemeine Art der Aktivität und die zuständige Gruppe. Alle Texte dafür stammen aus festen Listen in diesem Projekt (`src/reduce.ts`).

## Entwicklung

Benötigt Node.js 26.

```sh
npm install
npm test        # bauen und testen
npm run site    # Seite mit Demo-Terminen in site/ erzeugen
```

Eine GitHub Action testet, erzeugt und veröffentlicht die Seite zweimal täglich.
