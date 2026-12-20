/* Inhalt dieser Seite. Nur diese Datei bearbeiten.
   Eintrag:  { typ: "pdf" | "h5p" | "video" | "link" | "seite", titel: "...", datei: "Datei.pdf" oder link: "https://...",
               info: "kurzer Zusatz", neu: true, sichtbar: false }
   - sichtbar: false blendet einen Eintrag oder Abschnitt aus (die Datei bleibt aber über ihre Adresse erreichbar).
   - Nach jedem Eintrag außer dem letzten in einer Liste steht ein Komma. */
window.INHALT = {
  "titel": "Mathematik",
  "pfad": [
    {
      "titel": "Startseite",
      "link": "../../"
    }
  ],
  "einleitung": "Materialien aus dem Mathematikunterricht. Wähle deine Klasse.",
  "abschnitte": [
    {
      "titel": "Klassen",
      "eintraege": [
        {
          "typ": "seite",
          "titel": "Klasse 9",
          "link": "09_Klasse/"
        }
      ]
    }
  ],
  "stand": "20.12.2026"
};
