/* Inhalt dieser Seite. Nur diese Datei bearbeiten.
   Eintrag:  { typ: "pdf" | "h5p" | "video" | "link" | "seite", titel: "...", datei: "Datei.pdf" oder link: "https://...",
               info: "kurzer Zusatz", neu: true, sichtbar: false }
   - sichtbar: false blendet einen Eintrag oder Abschnitt aus (die Datei bleibt aber über ihre Adresse erreichbar).
   - Nach jedem Eintrag außer dem letzten in einer Liste steht ein Komma. */
window.INHALT = {
  "fach": "Mathematik | Klasse 9",
  "titel": "Vorbereitung auf die Klassenarbeit",
  "kurztitel": "Klassenarbeit",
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
  "einleitung": "Funktionsgleichungen aufstellen und quadratische Gleichungen lösen, mit linearen Gleichungssystemen als Werkzeug.",
  "abschnitte": [
    {
      "titel": "Schritt 1: Wo stehe ich?",
      "hinweis": "Fülle die Checkliste aus. Wo du unsicher bist, wiederholst du mit den Aufgaben aus der rechten Spalte.",
      "eintraege": [
        {
          "typ": "pdf",
          "titel": "Checkliste zur Klausurvorbereitung",
          "datei": "Checkliste_Klausurvorbereitung.pdf"
        }
      ]
    },
    {
      "titel": "Schritt 2: Üben in drei Inhaltsfeldern",
      "hinweis": "Jedes Inhaltsfeld hat drei Anforderungsniveaus. Wer Anforderungsniveau 1 sicher beherrscht, startet direkt mit Anforderungsniveau 2.",
      "eintraege": [
        {
          "typ": "seite",
          "titel": "Inhaltsfeld A: Lineare Gleichungssysteme",
          "link": "A_LGS/"
        },
        {
          "typ": "seite",
          "titel": "Inhaltsfeld B: Funktionsgleichungen aufstellen",
          "link": "B_Funktionsgleichungen/"
        },
        {
          "typ": "seite",
          "titel": "Inhaltsfeld C: Quadratische Gleichungen lösen",
          "link": "C_Quadratische_Gleichungen/"
        }
      ]
    },
    {
      "titel": "Nachschlagen",
      "eintraege": [
        {
          "typ": "link",
          "titel": "Nachschlage-Seite",
          "info": "Verfahren, Beispiele und Videos zu allen Inhaltsfeldern",
          "link": "nachschlagen.html"
        }
      ]
    },
    {
      "titel": "Schritt 3: Rückmeldung",
      "hinweis": "Lade am Ende eine DIN-A4-Seite in Teams hoch. Du bekommst eine persönliche Rückmeldung.",
      "eintraege": [
        {
          "typ": "pdf",
          "titel": "Mein Lernstand",
          "datei": "Mein_Lernstand.pdf"
        }
      ]
    }
  ],
  "stand": "20.12.2026"
};
