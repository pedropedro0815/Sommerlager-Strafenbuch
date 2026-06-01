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

## Hinweise

- Die App speichert ausschliesslich lokal im verwendeten Browser.
- Ein Browserwechsel oder das Loeschen lokaler Website-Daten entfernt gespeicherte Eintraege.
- Fuer Team-Nutzung auf mehreren Geraeten ist derzeit kein Sync enthalten.
