/* Inhalt dieser Seite. Nur diese Datei bearbeiten.
   Eintrag:  { typ: "pdf" | "h5p" | "video" | "link" | "seite", titel: "...", datei: "Datei.pdf" oder link: "https://...",
               info: "kurzer Zusatz", neu: true, sichtbar: false }
   - sichtbar: false blendet einen Eintrag oder Abschnitt aus (die Datei bleibt aber über ihre Adresse erreichbar).
   - Nach jedem Eintrag außer dem letzten in einer Liste steht ein Komma. */
window.INHALT = {
  "fach": "Mathematik | Klasse 9",
  "titel": "Inhaltsfeld C: Quadratische Gleichungen lösen",
  "kurztitel": "Inhaltsfeld C",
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
  "einleitung": "Wähle dein Anforderungsniveau. Die Tipps stehen jeweils auf Seite 2 des Arbeitsblatts.",
  "abschnitte": [
    {
      "titel": "Arbeitsblätter",
      "eintraege": [
        {
          "typ": "pdf",
          "titel": "Anforderungsniveau 1: Quadratische Gleichungen",
          "info": "Wurzelziehen, Ausklammern, pq-Formel, quadratische Ergänzung",
          "datei": "AB_C1_Quadratische_Gleichungen.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Anforderungsniveau 2: Quadratische Gleichungen",
          "info": "Verfahren begründet wählen, Anzahl der Lösungen, Fehler finden",
          "datei": "AB_C2_Quadratische_Gleichungen.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Anforderungsniveau 3: Probleme lösen",
          "info": "Gewinn und Bogenbrücke",
          "datei": "AB_C3_Quadratische_Gleichungen.pdf"
        }
      ]
    },
    {
      "titel": "Nachschlagen",
      "eintraege": [
        {
          "typ": "link",
          "titel": "Verfahren und Beispiele zu Inhaltsfeld C",
          "link": "../nachschlagen.html#C1"
        }
      ]
    },
    {
      "titel": "Interaktiv üben",
      "sichtbar": false,
      "eintraege": [
        {
          "typ": "h5p",
          "titel": "Selbstkontrolle Inhaltsfeld C",
          "info": "mit direkter Rückmeldung",
          "datei": "h5p_C_Selbstkontrolle.html"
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
          "titel": "Lösungen Anforderungsniveau 1",
          "datei": "loesungen/Loesungen_C1.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Lösungen Anforderungsniveau 2",
          "datei": "loesungen/Loesungen_C2.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Lösungen Anforderungsniveau 3",
          "datei": "loesungen/Loesungen_C3.pdf"
        }
      ]
    }
  ],
  "stand": "20.12.2026"
};
