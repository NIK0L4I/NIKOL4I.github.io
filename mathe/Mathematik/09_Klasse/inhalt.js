/* Inhalt dieser Seite. Nur diese Datei bearbeiten.
   Eintrag:  { typ: "pdf" | "h5p" | "video" | "link" | "seite", titel: "...", datei: "Datei.pdf" oder link: "https://...",
               info: "kurzer Zusatz", neu: true, sichtbar: false }
   - sichtbar: false blendet einen Eintrag oder Abschnitt aus (die Datei bleibt aber über ihre Adresse erreichbar).
   - Nach jedem Eintrag außer dem letzten in einer Liste steht ein Komma. */
window.INHALT = {
  "fach": "Mathematik | Klasse 9",
  "titel": "Klasse 9",
  "pfad": [
    {
      "titel": "Mathematik",
      "link": "../"
    }
  ],
  "einleitung": "Hier findest du alle Materialien aus dem Unterricht, sortiert nach Unterrichtsreihen.",
  "aktuell": {
    "marke": "Aktuell",
    "titel": "Vorbereitung auf die Klassenarbeit",
    "link": "02_Klassenarbeit/",
    "text": "Checkliste, Arbeitsblätter auf drei Anforderungsniveaus und Nachschlage-Seite"
  },
  "abschnitte": [
    {
      "titel": "Unterrichtsreihen",
      "eintraege": [
        {
          "typ": "seite",
          "titel": "Quadratische Gleichungen",
          "info": "Nullstellen, pq-Formel, Anzahl der Lösungen",
          "link": "01_Quadratische_Gleichungen/"
        },
        {
          "typ": "seite",
          "titel": "Vorbereitung auf die Klassenarbeit",
          "info": "Funktionsgleichungen aufstellen und quadratische Gleichungen lösen",
          "link": "02_Klassenarbeit/",
          "neu": true
        }
      ]
    }
  ],
  "stand": "20.12.2026"
};
