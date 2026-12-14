// =========================================================
// design kitchen – JavaScript (für alle Seiten)
// Mit den Pfeilen links kannst du die #region-Abschnitte einklappen.
// =========================================================


// #region EINBLENDEN – Inhalte gleiten beim Scrollen herein (siehe style.css > EINBLENDEN)
// ▼ Der IntersectionObserver meldet sich, sobald ein Element in den Bildschirm kommt.
//   Dann bekommt es die Klasse "ist-da" und das CSS macht den Rest (ruhig, 1 Sekunde).
const beobachter = new IntersectionObserver((eintraege) => {
  eintraege.forEach((eintrag) => {
    if (eintrag.isIntersecting) {
      eintrag.target.classList.add("ist-da");
      beobachter.unobserve(eintrag.target);   // ⬅ nur einmal, danach nicht mehr beobachten
    }
  });
}, { threshold: 0.15 });                      // ⬅ 15 % sichtbar reicht

// ▼ .buehne = Vorhang auf der Startseite, geht auch erst beim Reinscrollen auf
document.querySelectorAll(".einblenden, .buehne").forEach((el) => beobachter.observe(el));
// #endregion


// #region PROGRAMMZEILEN NACHEINANDER – jede Zeile kommt ein kleines bisschen später
document.querySelectorAll(".ablauf").forEach((liste) => {
  [...liste.children].forEach((zeile, nummer) => {
    zeile.style.setProperty("--verzoegerung", nummer * 0.09 + "s");   // ⬅ 0s, 0.09s, 0.18s …
  });
});
// #endregion


// #region FLIPKARTEN – Vorträge: Klick oder Tipp dreht die Karte um, der nächste dreht sie zurück
// ▼ Vorher drehte sich die Karte nur bei :hover oder :focus-within. Nach einem Klick auf den Link
//   behielt der Link den Fokus, die Karte blieb hängen. Jetzt merkt sich die Karte selbst ihren Zustand
//   (Klasse "ist-gedreht", das Drehen macht das CSS in vortraege.css).
document.querySelectorAll(".flip-card").forEach((karte) => {
  const vorne   = karte.querySelector(".flip-card-front");
  const hinten  = karte.querySelector(".flip-card-back");
  const knopf   = karte.querySelector(".flip-hinweis");   // ⬅ "Mehr erfahren"
  const zurueck = karte.querySelector(".flip-zurueck");   // ⬅ ✕ auf der Rückseite

  // ▼ inert = "gerade nicht da": Die versteckte Seite ist für Tab-Taste und Screenreader gesperrt
  hinten.inert = true;

  const drehen = (umgedreht, fokusMitnehmen) => {
    karte.classList.toggle("ist-gedreht", umgedreht);
    knopf.setAttribute("aria-expanded", String(umgedreht));
    // ▼ Reihenfolge wichtig: erst die neue Seite freigeben und den Fokus rüberholen,
    //   dann die alte Seite sperren. Sonst ginge der Fokus verloren.
    (umgedreht ? hinten : vorne).inert = false;
    if (fokusMitnehmen) (umgedreht ? zurueck : knopf).focus({ preventScroll: true });
    (umgedreht ? vorne : hinten).inert = true;
  };

  // ▼ Klick irgendwo auf die Karte (auch "Mehr erfahren" und ✕, deren Klick kommt hier an)
  karte.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;              // ⬅ Link auf der Rückseite: ganz normal öffnen, nicht drehen
    if (String(getSelection())) return;             // ⬅ wer Text markiert, will nicht drehen
    const fokusDrin = karte.contains(document.activeElement);   // ⬅ per Tastatur bedient? Dann Fokus mitnehmen
    drehen(!karte.classList.contains("ist-gedreht"), fokusDrin);
  });

  // ▼ Esc dreht eine offene Karte zurück, wenn man gerade mit der Tastatur darin ist
  karte.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && karte.classList.contains("ist-gedreht")) drehen(false, true);
  });
});
// #endregion


// #region PROGRAMM-TAGE EINKLAPPEN – nur programm.html, nur Handy und Tablet
// ▼ Wie auf der Startseite: Samstag offen, Sonntag zu. Klick auf den blauen Kopf klappt auf und zu.
//   Am Desktop (ab 1100 px) blendet das CSS den Knopf aus und zeigt beide Tage immer.
document.querySelectorAll(".programm-tag__knopf").forEach((knopf) => {
  const tag = knopf.closest(".programm-tag");
  const setzen = (offen) => {
    knopf.setAttribute("aria-expanded", String(offen));
    tag.classList.toggle("ist-zu", !offen);
  };
  // ▼ Start: nur der Sonntag ist zu. Ausnahme: Adresse endet auf #tag2 (Link "Tag 2"), dann ist er offen
  if (tag.id === "tag2" && location.hash !== "#tag2") setzen(false);

  // ▼ Klick irgendwo auf den blauen Kopf (nicht nur auf den kleinen Knopf)
  tag.querySelector(".programm-tag-header").addEventListener("click", () => {
    setzen(knopf.getAttribute("aria-expanded") !== "true");
  });
});

// ▼ Die Knöpfe "Tag 1" / "Tag 2" oben klappen ihren Tag auf, bevor die Seite hinspringt
document.querySelectorAll('.programm-tabs a[href^="#tag"]').forEach((link) => {
  link.addEventListener("click", () => {
    const tag = document.querySelector(link.getAttribute("href"));
    const knopf = tag && tag.querySelector(".programm-tag__knopf");
    if (knopf) { knopf.setAttribute("aria-expanded", "true"); tag.classList.remove("ist-zu"); }
  });
});
// #endregion


// #region ANMELDEN – nach dem Absenden ein Pop-up zeigen, danach "Danke" (nur auf anmelden.html)
// ▼ Das Formular verschickt nichts (kein Server). Ohne das hier würde die Seite nur neu laden.
//   "submit" kommt erst, wenn alle Pflichtfelder (required) ausgefüllt sind – das prüft der Browser selbst.
const formular = document.querySelector(".formular");
const popup = document.querySelector("#danke-popup");

// ▼ Statt des Formulars eine Danke-Karte zeigen (kommt, sobald das Pop-up zu ist)
function dankeZeigen() {
  formular.innerHTML = `
    <div class="schritt danke">
      <h2>Danke für deine Anmeldung!</h2>
      <p>Wir freuen uns auf dich bei der design kitchen 2027.</p>
      <a class="button mit-pfeil" href="programm.html">Programm ansehen</a>
    </div>`;
  formular.scrollIntoView({ behavior: "smooth", block: "start" });
}

if (formular) {
  formular.addEventListener("submit", (ereignis) => {
    ereignis.preventDefault();                                   // ⬅ Seite NICHT neu laden

    if (popup && popup.showModal) {
      // ▼ Vorname = das erste Wort aus dem Feld "Vorname Nachname"
      const vorname = formular.elements.name.value.trim().split(" ")[0];
      popup.querySelector(".popup__name").textContent = vorname ? ", " + vorname : "";   // ⬅ textContent = nur Text, kein HTML (sicher)
      popup.showModal();                                         // ⬅ Pop-up auf, Rest der Seite dunkel und gesperrt
      popup.addEventListener("close", dankeZeigen, { once: true });   // ⬅ "close" kommt bei Knopf UND Esc
    } else {
      dankeZeigen();                                             // ⬅ sehr alter Browser ohne <dialog>: gleich die Danke-Karte
    }
  });
}
// #endregion


// #region VERSTECKTER KNOPF – der rote Tomaten-Punkt im Footer schaltet alle Fotos auf schwarz-weiß und zurück
// ▼ Normal zeigt die Seite die Fotos in Originalfarbe (assets/img/fotos-farbig/).
//   Die getönten Fassungen (Kakao bis Sahne, siehe 00_Material/Bilderliste.md) liegen mit GLEICHEM Dateinamen
//   und GLEICHEM Ausschnitt in assets/img/fotos/. Umschalten heißt also nur: im Bildpfad
//   "img/fotos-farbig/" gegen "img/fotos/" tauschen.
//   Nichts wird gespeichert: Nach dem Neuladen (oder auf der nächsten Seite) ist alles wieder farbig.
//   Der Knopf selbst steht in layout.js (Footer), deshalb horcht hier das ganze Dokument auf den Klick.
let schwarzweiss = false;   // ⬅ Zustand: sind die Fotos gerade schwarz-weiß getönt?
let runde = 0;              // ⬅ zählt die Klicks mit, falls jemand schneller klickt, als die Bilder laden

document.addEventListener("click", async (ereignis) => {
  const knopf = ereignis.target.closest(".farbpunkt-knopf");
  if (!knopf) return;                                        // ⬅ Klick woanders hin: nichts tun

  schwarzweiss = !schwarzweiss;
  const dieseRunde = ++runde;
  knopf.setAttribute("aria-pressed", String(schwarzweiss));  // ⬅ Screenreader: Knopf ist an oder aus

  // ▼ Alle Fotos der Seite (farbig ODER schon getönt). Beim ersten Mal merkt sich jedes Bild seinen
  //   farbigen Pfad in data-farbig, daraus wird der Pfad der getönten Fassung gebaut
  const fotos = [...document.querySelectorAll('img[src*="img/fotos"]')];
  fotos.forEach((bild) => { bild.dataset.farbig ??= bild.getAttribute("src"); });
  const ziel = (bild) => schwarzweiss ? bild.dataset.farbig.replace("img/fotos-farbig/", "img/fotos/") : bild.dataset.farbig;

  // ▼ Erst ALLE neuen Bilder im Hintergrund laden, dann alle GLEICHZEITIG tauschen (sonst wechseln sie nacheinander)
  await Promise.all(fotos.map((bild) => {
    const vorab = new Image();
    vorab.src = ziel(bild);
    return vorab.decode().catch(() => {});                   // ⬅ fehlt ein Bild, trotzdem weitermachen
  }));
  if (dieseRunde !== runde) return;                          // ⬅ inzwischen nochmal geklickt: der neuere Klick gewinnt

  fotos.forEach((bild) => {
    bild.src = ziel(bild);
    bild.classList.remove("farbwechsel");                    // ⬅ weicher Übergang (style.css > FOOTER)
    void bild.offsetWidth;                                   // ⬅ Trick: Browser "vergisst" die alte Animation, sie startet neu
    bild.classList.add("farbwechsel");
  });
});
// #endregion
