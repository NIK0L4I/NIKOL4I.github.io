/* Inhalt dieser Seite. Nur diese Datei bearbeiten.
   Eintrag:  { typ: "pdf" | "h5p" | "video" | "link" | "seite", titel: "...", datei: "Datei.pdf" oder link: "https://...",
               info: "kurzer Zusatz", neu: true, sichtbar: false }
   - sichtbar: false blendet einen Eintrag oder Abschnitt aus (die Datei bleibt aber über ihre Adresse erreichbar).
   - Nach jedem Eintrag außer dem letzten in einer Liste steht ein Komma. */
window.INHALT = {
  "fach": "Mathematik | Klasse 9",
  "titel": "Inhaltsfeld A: Lineare Gleichungssysteme",
  "kurztitel": "Inhaltsfeld A",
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
          "titel": "Anforderungsniveau 1: LGS sicher lösen",
          "info": "Verfahren Schritt für Schritt, grafisch lösen",
          "datei": "AB_A1_LGS.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Anforderungsniveau 2: LGS verstehen",
          "info": "Graph und Rechnung verbinden, Fehler finden, Verfahren begründen",
          "datei": "AB_A2_LGS.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Anforderungsniveau 3: Probleme mit LGS lösen",
          "info": "Kosten, Umsatz und Gewinn",
          "datei": "AB_A3_LGS.pdf"
        }
      ]
    },
    {
      "titel": "Nachschlagen",
      "eintraege": [
        {
          "typ": "link",
          "titel": "Verfahren und Beispiele zu Inhaltsfeld A",
          "link": "../nachschlagen.html#A1"
        }
      ]
    },
    {
      "titel": "Interaktiv üben",
      "sichtbar": false,
      "eintraege": [
        {
          "typ": "h5p",
          "titel": "Selbstkontrolle Inhaltsfeld A",
          "info": "mit direkter Rückmeldung",
          "datei": "h5p_A_Selbstkontrolle.html"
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
          "datei": "loesungen/Loesungen_A1.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Lösungen Anforderungsniveau 2",
          "datei": "loesungen/Loesungen_A2.pdf"
        },
        {
          "typ": "pdf",
          "titel": "Lösungen Anforderungsniveau 3",
          "datei": "loesungen/Loesungen_A3.pdf"
        }
      ]
    }
  ],
  "stand": "20.12.2026"
};
