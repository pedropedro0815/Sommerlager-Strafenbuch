# Sommerlager Strafenbuch

Eine kleine statische Web-App fuer Pfadfinder-Sommerlager, um Straf-Eintraege schnell zu erfassen, als abgegolten zu markieren und uebersichtlich nachzuverfolgen.

## Funktionen

- Neuer Eintrag ueber grossen Button "Neuer Eintrag"
- Formular mit den Feldern:
  - Gruppe/Stufe/Sippe
  - Wann
  - Was wurde gemacht
  - Resultierende Strafe
- Checkbox pro Eintrag zum Abhaken von "Abgegolten"
- Visuelle Kennzeichnung abgegoltener Eintraege
- Filter fuer die Listenansicht in der Reihenfolge:
  - Alle
  - Offen
  - Abgegolten
- Export der aktuellen Ansicht:
  - Teilen (auf mobilen Geraeten, wenn verfuegbar)
  - Kopieren
  - Fallback bei eingeschraenkten Browser-APIs
- Theme- und Kontrast-Umschaltung
- Lokale Speicherung im Browser (localStorage)

## Technik

- Reines HTML, CSS und JavaScript
- Kein Build-Schritt, kein Framework erforderlich
- Datenhaltung lokal im Browser

## Projektstruktur

- index.html: Seitenstruktur und UI-Elemente
- style.css: Design, Layout, Theme- und Statusdarstellung
- app.js: Zustand, Render-Logik, Filter, Persistenz und Export
- Logo/logo.png: Header-Branding
- project-template-skill/: mitgelieferte Referenz- und Vorgabedateien

## Schnellstart

1. Projektordner oeffnen.
2. index.html im Browser starten (Doppelklick oder mit Live Server).
3. Mit "Neuer Eintrag" einen Datensatz erfassen.
4. Eintraege per Checkbox als abgegolten markieren.

## Bedienung

- Neuer Eintrag: oeffnet den Eingabe-Dialog.
- Liste kopieren / Textansicht oeffnen: exportiert den aktuellen Listenstand gemaess aktivem Filter.
- Filter:
  - Alle: zeigt alle Eintraege
  - Offen: zeigt nur offene Eintraege
  - Abgegolten: zeigt nur erledigte Eintraege
- Daten zuruecksetzen: loescht alle lokal gespeicherten Eintraege nach Bestaetigung.

## Screenshots und GIFs

Die detaillierte Erfassungs-Checkliste liegt in docs/SCREENSHOT_CHECKLIST.md.
Empfohlener Ablageort fuer Bildmaterial: docs/media/.

Empfohlene Doku-Bilder fuer das Team:

1. Startansicht mit Filterbereich und "Neuer Eintrag"-Button
2. Dialog fuer neuen Eintrag (alle Pflichtfelder sichtbar)
3. Listenansicht mit offenem und abgegoltenem Eintrag
4. GIF fuer den kompletten Ablauf: Eintrag erstellen -> abhaken -> Filter wechseln

Empfohlene Dateinamen:

- screenshot-startansicht.png
- screenshot-dialog-neuer-eintrag.png
- screenshot-abgegolten-status.png
- demo-eintrag-workflow.gif

### Platzhalter zum direkten Einbetten

Startansicht:

![Startansicht](docs/media/screenshot-startansicht.png)

Dialog Neuer Eintrag:

![Dialog Neuer Eintrag](docs/media/screenshot-dialog-neuer-eintrag.png)

Status Offen und Abgegolten:

![Status Offen und Abgegolten](docs/media/screenshot-abgegolten-status.png)

Workflow als GIF:

![Workflow Eintrag erstellen und abhaken](docs/media/demo-eintrag-workflow.gif)

Hinweis: Wenn eine Datei noch nicht vorhanden ist, bleibt in der Vorschau nur ein leerer Bildplatzhalter sichtbar. Sobald die Datei im Ordner docs/media liegt, wird sie automatisch angezeigt.

## Fuer das Leiterteam

Empfohlener Ablauf im Lageralltag:

1. Immer direkt nach einem Vorfall einen Eintrag erfassen.
2. Kurz und konkret formulieren: Was ist passiert, welche Strafe wurde vereinbart.
3. Erst abhaken, wenn die Strafe wirklich abgegolten wurde.
4. Vor der Tagesrunde den Filter "Offen" pruefen.
5. Fuer Besprechungen bei Bedarf den aktuellen Stand kopieren/teilen.

Praktische Hinweise:

- Wenn mehrere Leitergeraete genutzt werden, Eintraege nur auf einem Hauptgeraet pflegen.
- Vor Browser-Updates oder Geraetewechsel den Stand einmal exportieren.
- Bei wichtigen Lagerdaten regelmaessig einen Text-Export als Backup ablegen.

## Hinweise

- Die App speichert ausschliesslich lokal im verwendeten Browser.
- Ein Browserwechsel oder das Loeschen lokaler Website-Daten entfernt gespeicherte Eintraege.
- Fuer Team-Nutzung auf mehreren Geraeten ist derzeit kein Sync enthalten.
