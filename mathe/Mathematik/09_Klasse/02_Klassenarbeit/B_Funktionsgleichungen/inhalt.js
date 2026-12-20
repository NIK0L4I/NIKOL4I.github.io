/* Inhalt dieser Seite. Nur diese Datei bearbeiten.
   Eintrag:  { typ: "pdf" | "h5p" | "video" | "link" | "seite", titel: "...", datei: "Datei.pdf" oder link: "https://...",
               info: "kurzer Zusatz", neu: true, sichtbar: false }
   - sichtbar: false blendet einen Eintrag oder Abschnitt aus (die Datei bleibt aber über ihre Adresse erreichbar).
   - Nach jedem Eintrag außer dem letzten in einer Liste steht ein Komma. */
window.INHALT = {
  "fach": "Mathematik | Klasse 9",
  "titel": "Baustein B: Funktionsgleichungen aufstellen",
  "kurztitel": "Baustein B",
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
      "titel": "Klassenarbeit",
      "link": "../"
    }
  ],
  "einleitung": "Wähle dein Niveau. Die Tipps stehen jeweils auf Seite 2 des Arbeitsblatts.",
  "abschnitte": [
    {
      "titel": "Arbeitsblätter",
      "eintraege": [
        {
          "typ": "pdf",
          "titel": "Niveau 1: Funktionsgleichungen",
          "info": "Ablesen, zeichnen, aufstellen, umwandeln",
          "datei": "AB_B1_Funktionsgleichungen.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Niveau 2: Funktionsgleichungen",
          "info": "Graph, Tabelle und Gleichung verbinden, Bedingungen nutzen",
          "datei": "AB_B2_Funktionsgleichungen.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Niveau 3: Gewinn modellieren",
          "info": "Welchen Preis sollen wir verlangen?",
          "datei": "AB_B3_Funktionsgleichungen.pdf"
        }
      ]
    },
    {
      "titel": "Nachschlagen",
      "eintraege": [
        {
          "typ": "link",
          "titel": "Verfahren und Beispiele zu Baustein B",
          "link": "../nachschlagen.html#B1"
        }
      ]
    },
    {
      "titel": "Interaktiv üben",
      "sichtbar": false,
      "eintraege": [
        {
          "typ": "h5p",
          "titel": "Selbstkontrolle Baustein B",
          "info": "mit direkter Rückmeldung",
          "datei": "h5p_B_Selbstkontrolle.html"
        }
      ]
    },
    {
      "titel": "Videos zum Üben",
      "sichtbar": false,
      "eintraege": [
        {
          "typ": "video",
          "titel": "Titel des Videos",
          "link": "https://www.youtube.com/watch?v=..."
        }
      ]
    },
    {
      "titel": "Lösungen",
      "sichtbar": false,
      "eintraege": [
        {
          "typ": "pdf",
          "titel": "Lösungen Niveau 1",
          "datei": "loesungen/Loesungen_B1.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Lösungen Niveau 2",
          "datei": "loesungen/Loesungen_B2.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Lösungen Niveau 3",
          "datei": "loesungen/Loesungen_B3.pdf"
        }
      ]
    }
  ],
  "stand": "20.12.2026"
};
