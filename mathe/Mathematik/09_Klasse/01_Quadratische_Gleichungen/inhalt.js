/* Inhalt dieser Seite. Nur diese Datei bearbeiten.
   Eintrag:  { typ: "pdf" | "h5p" | "video" | "link" | "seite", titel: "...", datei: "Datei.pdf" oder link: "https://...",
               info: "kurzer Zusatz", neu: true, sichtbar: false }
   - sichtbar: false blendet einen Eintrag oder Abschnitt aus (die Datei bleibt aber über ihre Adresse erreichbar).
   - Nach jedem Eintrag außer dem letzten in einer Liste steht ein Komma. */
window.INHALT = {
  "fach": "Mathematik | Klasse 9",
  "titel": "Quadratische Gleichungen",
  "pfad": [
    {
      "titel": "Mathematik",
      "link": "../../"
    },
    {
      "titel": "Klasse 9",
      "link": "../"
    }
  ],
  "einleitung": "Materialien aus den einzelnen Stunden der Reihe.",
  "abschnitte": [
    {
      "titel": "Stunden",
      "eintraege": [
        {
          "typ": "seite",
          "titel": "Gewinn und Verlust am Waffelstand",
          "info": "Nullstellen im Sachzusammenhang",
          "link": "01_Gewinn_am_Waffelstand/"
        },
        {
          "typ": "seite",
          "titel": "Ist die App kaputt?",
          "info": "Wie viele Lösungen hat eine quadratische Gleichung?",
          "link": "02_Anzahl_der_Loesungen/"
        },
        {
          "typ": "seite",
          "titel": "Weihnachtsmarkt",
          "info": "Übung im Sachzusammenhang",
          "link": "03_Weihnachtsmarkt/"
        }
      ]
    }
  ],
  "stand": "20.12.2026"
};
