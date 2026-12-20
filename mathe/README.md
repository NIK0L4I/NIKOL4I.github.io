# Unterrichtsmaterial

Startseite: `index.html`. Ältere Materialien liegen unter `mathe/`, neue unter `Mathematik/`.

## Aufbau von `Mathematik/`

```
Mathematik/
├── index.html + inhalt.js          Fachseite (Klassen)
├── _vorlage/                       Design und Seitenbau, nicht bearbeiten
│   ├── stil.css
│   └── seite.js
└── 09_Klasse/
    ├── index.html + inhalt.js      Startseite Klasse 9 mit Kasten „Aktuell“
    ├── 01_Quadratische_Gleichungen/        Unterrichtsreihe
    │   ├── index.html + inhalt.js
    │   └── 02_Anzahl_der_Loesungen/        eine Stunde = ein Ordner
    └── 02_Klassenarbeit/                   Lernweg zur Klassenarbeit
        ├── index.html + inhalt.js
        ├── nachschlagen.html               Nachschlage-Seite (Videos oben in der Datei eintragen)
        └── A_LGS/ …                        ein Ordner je Baustein, darin loesungen/
```

Jede Seite besteht aus zwei Dateien: `index.html` (immer gleich) und `inhalt.js` (der Inhalt).
**Bearbeitet wird nur `inhalt.js`.**

## Material hinzufügen

1. Datei in den passenden Ordner hochladen.
2. In `inhalt.js` desselben Ordners einen Eintrag ergänzen, z. B.:
   ```js
   { "typ": "pdf", "titel": "Arbeitsblatt Niveau 2", "datei": "AB_A2_LGS.pdf" },
   ```
   - `typ`: `pdf`, `h5p`, `video`, `link` oder `seite` (Unterordner, z. B. `"link": "A_LGS/"`)
   - Für Videos und externe Seiten `"link": "https://…"` statt `"datei"`.
   - `"info": "…"` zeigt einen kurzen Zusatz, `"neu": true` ein Etikett „neu“.
   - Kommas: Nach jedem Eintrag außer dem letzten steht ein Komma. Fehlt eins, zeigt die Seite eine Fehlermeldung.

## Ausblenden und Freischalten

`"sichtbar": false` blendet einen Eintrag oder einen ganzen Abschnitt aus, z. B. Lösungen, H5P und Videos in den Baustein-Ordnern.
Zum Freischalten auf `true` ändern (oder die Zeile löschen).
Achtung: Ausgeblendete Dateien sind über ihre genaue Adresse trotzdem erreichbar. Vertrauliches gehört nach Teams.

## Neue Stunde anlegen

1. Einen vorhandenen Stundenordner kopieren, z. B. `03_Weihnachtsmarkt/` → `04_Neues_Thema/`.
2. In der neuen `inhalt.js` Titel und Einträge anpassen.
3. In der `inhalt.js` der Reihe einen Eintrag `{ "typ": "seite", "titel": "…", "link": "04_Neues_Thema/" }` ergänzen.

Die `index.html` muss nicht geändert werden, solange der neue Ordner gleich tief liegt wie der kopierte.

## „Aktuell“ auf der Klassenseite ändern

In `Mathematik/09_Klasse/inhalt.js` den Block `"aktuell"` anpassen (Titel, Link, Text). Ein QR-Code an der Tafel auf
`…/Mathematik/09_Klasse/` führt dann immer zur aktuellen Stunde.

## H5P aus Lumi einbinden

1. In Lumi: Exportieren → „Alles in einer HTML-Datei“.
2. Datei als `h5p_A_Selbstkontrolle.html` (bzw. B, C) in den Baustein-Ordner hochladen.
3. In dessen `inhalt.js` beim Abschnitt „Interaktiv üben“ `"sichtbar": false` entfernen.
Es werden keine Ergebnisse gespeichert. Nach dem Neuladen ist alles zurückgesetzt.

## Wichtig

- Ordner- und Dateinamen ohne Leerzeichen und Umlaute. Groß- und Kleinschreibung zählt (`Mathematik` ≠ `mathematik`).
- Nach dem Druck von QR-Codes nichts mehr umbenennen. Neue Fassung einer Datei unter **demselben Namen** hochladen.
- `mathe/ka/` enthält Weiterleitungen für ältere QR-Codes. Nicht löschen.
- `.nojekyll` nicht löschen.
- Eine Datei darf höchstens 100 MB groß sein. Änderungen sind nach etwa einer Minute online.

## QR-Adressen

Basis: `https://nik0l4i.github.io/NIKOL4I.github.io/`

| Seite | Adresse |
|---|---|
| Klasse 9 | `…/Mathematik/09_Klasse/` |
| Klassenarbeit | `…/Mathematik/09_Klasse/02_Klassenarbeit/` |
| Nachschlage-Seite (auf den Arbeitsblättern) | `…/Mathematik/09_Klasse/02_Klassenarbeit/nachschlagen.html#A1` usw. |
| Baustein A, B, C | `…/02_Klassenarbeit/A_LGS/`, `…/B_Funktionsgleichungen/`, `…/C_Quadratische_Gleichungen/` |
