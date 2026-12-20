/* Baut eine Seite aus window.INHALT (steht in inhalt.js im selben Ordner).
   Diese Datei muss nicht bearbeitet werden. */
(function () {
  var I = window.INHALT;
  var ziel = document.getElementById("seite");
  if (!I) { ziel.innerHTML = '<div class="huelle"><p class="fehler">Die Datei inhalt.js fehlt oder enthält einen Fehler (z. B. ein fehlendes Komma).</p></div>'; return; }

  var SYMBOLE = {
    pdf:   '<svg viewBox="0 0 32 32" fill="none" stroke="#000" stroke-width="1.8"><path d="M8 3h11l6 6v20H8z"/><path d="M19 3v6h6"/><path d="M12 16h9M12 20h9M12 24h6"/></svg>',
    h5p:   '<svg viewBox="0 0 32 32" fill="none" stroke="#000" stroke-width="1.8"><rect x="4" y="6" width="24" height="18" rx="2"/><path d="M11 29h10M16 24v5"/><path d="M11 15l3 3 7-7"/></svg>',
    video: '<svg viewBox="0 0 32 32" fill="none" stroke="#000" stroke-width="1.8"><rect x="3" y="7" width="26" height="18" rx="3"/><path d="M13 11.5v9l8-4.5z" fill="#000"/></svg>',
    link:  '<svg viewBox="0 0 32 32" fill="none" stroke="#000" stroke-width="1.8"><path d="M14 18a5 5 0 0 0 7 0l5-5a5 5 0 0 0-7-7l-2 2"/><path d="M18 14a5 5 0 0 0-7 0l-5 5a5 5 0 0 0 7 7l2-2"/></svg>',
    seite: '<svg viewBox="0 0 32 32" fill="none" stroke="#000" stroke-width="1.8"><path d="M4 9h9l3 3h12v14H4z"/><path d="M14 19h8M19 16l3 3-3 3"/></svg>'
  };
  var ARTEN = { pdf:"PDF", h5p:"Interaktiv", video:"Video", link:"Link", seite:"Öffnen" };

  function el(tag, klasse, text) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text != null) e.textContent = text;
    return e;
  }

  document.title = (I.titel || "Mathematik") + " · Mathematik";
  var h = el("div", "huelle");

  // Kopf mit Pfad
  var kopf = el("header", "kopf");
  kopf.appendChild(el("div", "fach", I.fach || "Mathematik"));
  if (I.pfad && I.pfad.length) {
    var nav = el("nav", "pfad"); nav.setAttribute("aria-label", "Pfad");
    I.pfad.forEach(function (p, i) {
      if (i) nav.appendChild(el("span", "trenner", "›"));
      var a = el("a", null, p.titel); a.href = p.link; nav.appendChild(a);
    });
    nav.appendChild(el("span", "trenner", "›"));
    nav.appendChild(el("span", null, I.kurztitel || I.titel));
    kopf.appendChild(nav);
  }
  h.appendChild(kopf);

  var main = el("main");
  main.appendChild(el("h1", null, I.titel));
  if (I.einleitung) main.appendChild(el("p", "einleitung", I.einleitung));

  // Kasten „Aktuell“
  if (I.aktuell && I.aktuell.link) {
    var ak = el("div", "aktuell");
    ak.appendChild(el("div", "marke", I.aktuell.marke || "Aktuell"));
    var al = el("a", null, I.aktuell.titel); al.href = I.aktuell.link; ak.appendChild(al);
    if (I.aktuell.text) ak.appendChild(el("div", "text", I.aktuell.text));
    main.appendChild(ak);
  }

  // Abschnitte mit Einträgen
  (I.abschnitte || []).forEach(function (abs) {
    if (abs.sichtbar === false) return;
    var eintraege = (abs.eintraege || []).filter(function (e) { return e.sichtbar !== false; });
    if (!eintraege.length && !abs.hinweis) return;
    var s = el("section", "abschnitt");
    s.appendChild(el("h2", null, abs.titel));
    if (abs.hinweis) s.appendChild(el("p", "hinweis", abs.hinweis));
    var ul = el("ul", "liste");
    eintraege.forEach(function (e) {
      var typ = SYMBOLE[e.typ] ? e.typ : "link";
      var li = el("li"), a = el("a");
      a.href = e.datei || e.link || "#";
      var extern = /^https?:/.test(a.getAttribute("href"));
      if (typ === "pdf" || typ === "h5p" || typ === "video" || extern) { a.target = "_blank"; a.rel = "noopener"; }
      var sym = el("span", "symbol"); sym.innerHTML = SYMBOLE[typ]; sym.setAttribute("aria-hidden", "true");
      var inh = el("span", "inhalt");
      var t = el("span", "titel", e.titel); if (e.neu) t.appendChild(el("span", "neu", "neu"));
      inh.appendChild(t);
      if (e.info) { inh.appendChild(document.createElement("br")); inh.appendChild(el("span", "info", e.info)); }
      a.appendChild(sym); a.appendChild(inh); a.appendChild(el("span", "art", ARTEN[typ]));
      li.appendChild(a); ul.appendChild(li);
    });
    s.appendChild(ul);
    main.appendChild(s);
  });
  h.appendChild(main);

  var fuss = el("footer", "fuss", I.fusszeile || "Mathematik · Materialien zum Unterricht");
  if (I.stand) fuss.textContent += " · Stand: " + I.stand;
  h.appendChild(fuss);
  ziel.appendChild(h);
})();
