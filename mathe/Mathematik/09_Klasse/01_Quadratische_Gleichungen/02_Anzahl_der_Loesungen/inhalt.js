/* Inhalt dieser Seite. Nur diese Datei bearbeiten.
   Eintrag:  { typ: "pdf" | "h5p" | "video" | "link" | "seite", titel: "...", datei: "Datei.pdf" oder link: "https://...",
               info: "kurzer Zusatz", neu: true, sichtbar: false }
   - sichtbar: false blendet einen Eintrag oder Abschnitt aus (die Datei bleibt aber über ihre Adresse erreichbar).
   - Nach jedem Eintrag außer dem letzten in einer Liste steht ein Komma. */
window.INHALT = {
  "fach": "Mathematik | Klasse 9",
  "titel": "Ist die App kaputt?",
  "kurztitel": "Anzahl der Lösungen",
  "pfad": [
    {
      "titel": "Mathematik",
      "link": "../../../"
    },
    {
      "titel": "Klasse 9",
      "link": "../../"
    },
    {
      "titel": "Quadratische Gleichungen",
      "link": "../"
    }
  ],
  "einleitung": "Wie viele Lösungen hat eine quadratische Gleichung?",
  "abschnitte": [
    {
      "titel": "Material",
      "eintraege": [
        {
          "typ": "pdf",
          "titel": "Arbeitsblatt: Ist die App kaputt?",
          "datei": "AB_App_kaputt.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Übungsblatt",
          "datei": "Uebung_App_kaputt.pdf"
        }
      ]
    },
    {
      "titel": "Hilfekarten",
      "hinweis": "Nimm eine Hilfekarte erst, wenn du allein nicht weiterkommst.",
      "eintraege": [
        {
          "typ": "pdf",
          "titel": "Hilfekarte 1",
          "datei": "Hilfekarte_1.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Hilfekarte 2",
          "datei": "Hilfekarte_2.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Hilfekarte 3",
          "datei": "Hilfekarte_3.pdf"
        }
      ]
    }
  ],
  "stand": "20.12.2026"
};
