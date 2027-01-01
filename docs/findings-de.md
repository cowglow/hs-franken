# Kalender der HS Franken: Bestandsaufnahme und Vorschlag zur Modernisierung

**Status:** öffentliche Fassung, zur Diskussion  
**Datum:** 1. Januar 2027  
**Erstellt von:** Bezirksleitung, Bezirk Brücke  
**Für:** alle, die den Kalender mit verbessern möchten

## Zusammenfassung

Der Kalender unter hs-franken.soka-gakkai.de erfüllt seine Hauptaufgabe: Mitglieder finden Aktivitäten, und Bezirksverantwortliche können sie eintragen. Allerdings macht er Routineaufgaben unnötig aufwendig und lässt sich nicht mit digitalen Kalendern verbinden. Auch Datenschutz und Wartung sollten neu betrachtet werden.

Wir bitten um drei Entscheidungen:

1. **Jetzt:** Datenschutz, Sicherheit und Wartung überprüfen.
2. **Danach:** einige gezielte Verbesserungen an der bestehenden Seite freigeben, darunter Kalender-Abonnements.
3. **Anschließend:** entscheiden, ob die heutige Anwendung aktualisiert oder ersetzt wird.

## Vorgehen

Wir haben am 1. Januar 2027 die öffentlichen Seiten, deren HTML-Code und das Eingabeformular aus Sicht der Bezirksleitung betrachtet. Wir hatten keinen Zugang zum Server oder zum Quellcode und haben keine Sicherheitstests durchgeführt. Mit *(zu bestätigen)* markierte Punkte sind Rückschlüsse von außen, die die IT schnell überprüfen kann.

## Ergebnisse

### 1. Datenschutz

Einträge im Kalender können persönliche Angaben enthalten. Welche Angaben nötig sind und wer sie sehen darf, sollte gemeinsam mit der oder dem Datenschutzbeauftragten festgelegt werden.

### 2. Sicherheit und Wartung

Die IT sollte Softwareversionen und Sicherheitseinstellungen überprüfen. Unsere genauen Beobachtungen gehen direkt an die Zuständigen und werden hier nicht veröffentlicht.

### 3. Sichtbare Fehler

- **Fehlerhafte Weiterleitung.** `http://hs-franken.soka-gakkai.de/readfirst/` leitet auf `https://hs-franken.soka-gakkai.dereadfirst/` weiter, eine Adresse, die es nicht gibt. In der Weiterleitungsregel fehlt ein Schrägstrich. Links auf einzelne Seiten funktionieren deshalb ohne `https` nicht.
- **Falsche Bezeichnung der Aktivität.** Ein Bezirkstermin ohne weitere Informationen heißt „Bezirksaktivität Brücke“. Sobald „Weitere Infos“ ausgefüllt ist, steht dort „(Bereich Mittelfranken)“, und der Bezirk wird nicht mehr genannt. Alle 51 Termine folgen diesem Muster (25 mit, 26 ohne weitere Informationen). Die Ursache ist daher vermutlich eine einzelne Zeile in der Seitenvorlage.
- **Verzögerte Aktualisierung.** Browser dürfen eine Liste zwei Stunden lang zwischenspeichern. Ein abgesagtes oder verschobenes Treffen kann so lange unverändert erscheinen.

### 4. Termine eintragen und verwalten

- **Keine Serientermine.** Ein monatliches Treffen muss zwölfmal im Jahr eingetragen werden.
- **Keine Endzeit.** Sie muss in den Freitext geschrieben werden.
- **Kein klarer Weg zum Löschen oder Absagen.** Nach unserer Erfahrung steht keine funktionierende Löschfunktion zur Verfügung. Einen Status „abgesagt“ gibt es nicht.
- **Kein Entwurf und keine Vorschau.** Ein Eintrag ist nach dem Speichern sofort öffentlich.
- **Keine Links erlaubt** in den weiteren Informationen, was bei Online-Treffen unpraktisch ist.
- **Missverständliche Hinweise im Formular.** Der Hinweis zum Feld „Bereich“ erklärt nicht, was bei einem Bezirkstermin auszuwählen ist.

### 5. HTML-Struktur

Am Bildschirm ist die Liste lesbar. Programme und Hilfsmittel wie Screenreader können sie jedoch nur schlecht auswerten.

| Befund | Auswirkung |
|---|---|
| Datum und Uhrzeit sind reiner Text ohne `<time>`-Elemente | Software muss das Datum aus deutschem Text ableiten |
| Termine sind nicht unter ihrem Datum gruppiert | Der Zusammenhang zwischen Tag und Termin ist nur optisch erkennbar |
| Der Titel eines Termins hat kein eigenes Element | Er lässt sich nicht zuverlässig auslesen oder gestalten |
| Termine haben weder ID noch Link | Einzelne Termine lassen sich nicht teilen und Änderungen nicht nachverfolgen |
| Keine `<main>`-, `<nav>`-, `<article>`- oder Listenelemente | Mit einem Screenreader ist keine effiziente Navigation möglich |
| Aufklappbare Terminüberschriften sind keine Schaltflächen und im ausgelieferten HTML nicht per Tastatur erreichbar | Details sind ohne Maus möglicherweise nicht zugänglich *(zu bestätigen)* |
| Die Überschriftenebenen sind nicht in der richtigen Reihenfolge (H1, H4, H3) | Die Gliederung der Seite ist irreführend |
| Abstände entstehen durch 86 Zeilenumbrüche und 51 leere Elemente | Die Seite ist schwerer zu pflegen und an Smartphones anzupassen |
| Kein Kalender-Feed, kein RSS und keine API gefunden | Mitglieder können nichts abonnieren und müssen die Seite selbst aufrufen |

Beispiel für eine klarere Struktur mit erfundenen Daten:

```html
<section aria-labelledby="d-2030-01-06">
  <h2 id="d-2030-01-06"><time datetime="2030-01-06">Sonntag, 6. Januar 2030</time></h2>
  <article id="event-123">
    <h3><a href="/events/123/">Beispielversammlung</a></h3>
    <p><time datetime="2030-01-06T11:00+01:00">11:00</time> bis
       <time datetime="2030-01-06T12:00+01:00">12:00 Uhr</time></p>
    <p>Bezirk Beispiel, Musterort</p>
  </article>
</section>
```

## Vorgeschlagenes Vorgehen

### Phase 1: Absichern und reparieren

- Die eingesetzten Softwareversionen und die Zuständigkeit für die Wartung klären.
- Eine Sicherung erstellen und die Wiederherstellung testen.
- Die HTTPS-Weiterleitung und die falsche Bezeichnung korrigieren und die zweistündige Zwischenspeicherung verkürzen.
- Eine Sicherheitsprüfung durchführen.
- Festlegen, welche persönlichen Angaben in Einträgen stehen dürfen, und nicht benötigte Angaben entfernen.

**Ergebnis:** Die dringendsten Risiken sind verringert, ohne dass sich für Mitglieder sichtbar etwas ändert.

### Phase 2: Die bestehende Seite verbessern

- Endzeit, Status „abgesagt“ und Serientermine ergänzen.
- Bezirksverantwortlichen das Recht geben, Termine ihres eigenen Bezirks zu löschen oder abzusagen.
- Kalender-Abonnements (ICS) und RSS für die Hauptstelle, jeden Bereich und jeden Bezirk anbieten. Öffentliche Feeds würden keine Namen, Adressen oder Kontaktdaten enthalten.
- Die HTML-Struktur korrigieren und mit Tastatur und Screenreader prüfen.

**Ergebnis:** Bezirksverantwortliche haben weniger Aufwand, und Mitglieder sehen Änderungen im eigenen Kalender.

### Phase 3: Eine dauerhafte Grundlage schaffen

| Option | Vorteile | Nachteile |
|---|---|---|
| **A. Die heutige Anwendung aktualisieren** | Daten, Konten und vertraute Formulare bleiben erhalten | Der Aufwand hängt vom vorhandenen Code ab |
| **B. Neuentwicklung auf aktueller Grundlage** | Saubere Struktur; Daten können übernommen werden | Mehr Aufwand zu Beginn; beide Systeme laufen eine Zeit lang parallel |
| **C. Ein vorhandenes Kalenderprodukt nutzen** | Wenig eigene Software zu pflegen | Weniger auf uns zugeschnitten; Datenschutz und Hosting sind zu prüfen |

**Empfehlung:** Die Entscheidung nach Phase 1 treffen, sobald die IT den Quellcode gesehen hat.

## Was wir beitragen können

- Anforderungen aus Sicht der Bezirksleitung beschreiben und Änderungen testen.
- Den Prototyp der reduzierten Kalender-Feeds weiterentwickeln. Er ist mit erfundenen Terminen online; echte Termine folgen erst nach schriftlicher Freigabe.
- Der Bezirk Brücke kann als Pilotgruppe dienen.

## Noch offene Fragen

1. Wer betreut heute den Server und die Anwendung, und ist der Quellcode verfügbar?
2. Welche Versionen sind im Einsatz, und wann wurden sie zuletzt aktualisiert?
3. Gibt es eine getestete Datensicherung?
4. Wurde der Kalender bereits datenschutzrechtlich geprüft?
5. Dürfen wir die Liste automatisch auslesen, um reduzierte Feeds zu erstellen?
6. Können Bezirksverantwortliche Löschrechte für ihre eigenen Termine erhalten?
7. Wer kann Phase 1 freigeben, und welches Budget oder welche ehrenamtliche Zeit steht zur Verfügung?
