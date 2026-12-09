// =========================================================
// design kitchen – HEADER und FOOTER für ALLE Seiten
//
// WIE ES FUNKTIONIERT (kurz):
// 1. Hier unten steht der HTML-Code von Header und Footer – EINMAL.
// 2. Daraus bauen wir zwei eigene HTML-Tags: <dk-header> und <dk-footer>.
//    (Eigene Tags heißen "Custom Elements" bzw. "Web Components".)
// 3. Jede Seite schreibt nur noch <dk-header></dk-header> hin.
//    Der Browser setzt dann automatisch den Code von hier ein.
// 4. Ändert man hier etwas, ändert es sich auf ALLEN Seiten.
//
// Eingebunden wird die Datei im <head> jeder Seite:
//    <script src="assets/js/layout.js"></script>
// =========================================================


// #region MENÜ – welche Seiten oben in der Navigation stehen
// ▼ Neue Seite ins Menü? Einfach hier eine Zeile ergänzen.
//   datei = Name der HTML-Datei, text = was im Menü steht
const MENUE = [
  { datei: "vortraege.html", text: "Vorträge" },
  { datei: "workshops.html", text: "Workshops" },
  { datei: "programm.html",  text: "Programm" },
  { datei: "showtime.html",  text: "Showtime" },
];
// #endregion


// #region AKTUELLE SEITE – herausfinden, auf welcher Seite wir gerade sind
// ▼ location.pathname ist die Adresse, z. B. "/vortraege.html".
//   Wir nehmen nur den letzten Teil (nach dem letzten "/").
//   Ist er leer (Adresse endet mit "/"), sind wir auf der Startseite.
const AKTUELLE_SEITE = location.pathname.split("/").pop() || "index.html";

// ▼ Merker fürs CSS: "JavaScript läuft". Erst dann werden Inhalte zum Einblenden versteckt
//   (siehe EINBLENDEN in style.css). Ohne JS bleibt so nichts unsichtbar.
document.documentElement.classList.add("js");
// #endregion


// #region HEADER – <dk-header>
class DkHeader extends HTMLElement {

  // ▼ connectedCallback läuft automatisch, sobald der Browser <dk-header> auf der Seite findet
  connectedCallback() {

    // ▼ Aus der MENUE-Liste oben wird für jeden Eintrag ein <a>-Link gebaut.
    //   Ist es die aktuelle Seite, bekommt der Link aria-current="page"
    //   (für Screenreader + im CSS hervorgehoben).
    const links = MENUE.map((punkt) => {
      const aktiv = punkt.datei === AKTUELLE_SEITE ? ' aria-current="page"' : "";
      return `<a href="${punkt.datei}"${aktiv}>${punkt.text}</a>`;
    }).join("");

    // ▼ innerHTML = "setze diesen HTML-Code in den Tag hinein"
    //   Die schrägen Anführungszeichen ` ` erlauben mehrzeiligen Text und ${...} für Variablen.
    this.innerHTML = `
      <header class="site-header">
        <div class="site-header__leiste">

          <!-- ▼ Logo von Eva (eine Zeile, blau). Klick = zurück zur Startseite -->
          <a href="index.html" class="site-header__logo">
            <img src="assets/img/logo/logo-zeile.png" alt="design kitchen – zur Startseite">
          </a>

          <button class="site-header__menueknopf" aria-expanded="false" aria-controls="hauptmenue">
            Menü
          </button>

          <nav class="site-header__nav" id="hauptmenue" aria-label="Hauptmenü">
            ${links}
            <a href="anmelden.html" class="button button--klein"${AKTUELLE_SEITE === "anmelden.html" ? ' aria-current="page"' : ""}>Anmelden</a>
          </nav>

        </div>
      </header>
    `;

    // ▼ HANDY-MENÜ: Klick auf "Menü" klappt die Navigation auf und zu.
    //   aria-expanded sagt (auch dem CSS), ob das Menü gerade offen ist.
    const knopf = this.querySelector(".site-header__menueknopf");
    knopf.addEventListener("click", () => {
      const offen = knopf.getAttribute("aria-expanded") === "true";
      knopf.setAttribute("aria-expanded", String(!offen));
    });

    // ▼ RUNTER SCROLLEN = Header weg, HOCH SCROLLEN = Header wieder da.
    //   Wir merken uns, wo die Seite beim letzten Mal stand, und vergleichen.
    //   Das Wegfahren selbst macht das CSS (dk-header.ist-weg in style.css).
    let vorher = window.scrollY;
    window.addEventListener("scroll", () => {
      const jetzt = window.scrollY;
      if (Math.abs(jetzt - vorher) < 8) return;          // ⬅ kleines Wackeln ignorieren
      const runter = jetzt > vorher && jetzt > 150;       // ⬅ ganz oben bleibt er immer sichtbar
      const menueOffen = knopf.getAttribute("aria-expanded") === "true";
      this.classList.toggle("ist-weg", runter && !menueOffen);
      vorher = jetzt;
    }, { passive: true });

    // ▼ Wer mit der Tab-Taste in den Header springt, soll ihn auch sehen
    this.addEventListener("focusin", () => this.classList.remove("ist-weg"));
  }
}
// ▼ Hier wird der neue Tag beim Browser angemeldet: "<dk-header> = DkHeader"
//   (Eigene Tags MÜSSEN einen Bindestrich im Namen haben.)
customElements.define("dk-header", DkHeader);
// #endregion


// #region FOOTER – <dk-footer>
class DkFooter extends HTMLElement {
  connectedCallback() {

    // ▼ "Sei dabei!" steht auf jeder Seite unten, nur auf der Anmeldeseite nicht (da ist man ja schon)
    const aufruf = AKTUELLE_SEITE === "anmelden.html" ? "" : `
        <div class="site-footer__aufruf innen">
          <img class="sticker site-footer__sticker schwebt" src="assets/img/sticker/dk_sticker_ticket_web.svg" alt="">
          <h2 class="titel">Sei dabei!</h2>
          <p>Zwei Tage voller Kreativität, Inspiration und neuer Perspektiven.</p>
          <a href="anmelden.html" class="button">Jetzt anmelden</a>
        </div>`;

    this.innerHTML = `
      <footer class="site-footer bogen">
        ${aufruf}

        <div class="site-footer__inhalt innen">

          <!-- ▼ Spalte 1: Logo und unser Satz aus dem Stylescape -->
          <div class="site-footer__marke">
            <a href="index.html" class="site-footer__logo">
              <img src="assets/img/logo/logo-gross.png" alt="design kitchen – zur Startseite">
            </a>
            <p>Vorträge, Workshops und Bühne frei für junge Kreative in München.</p>
          </div>

          <!-- ▼ Spalte 2: alle Seiten -->
          <nav class="site-footer__spalte" aria-label="Seiten">
            <h2>Seiten</h2>
            <a href="vortraege.html">Vorträge</a>
            <a href="workshops.html">Workshops</a>
            <a href="programm.html">Programm</a>
            <a href="showtime.html">Showtime</a>
            <a href="anmelden.html">Anmelden</a>
          </nav>

          <!-- ▼ Spalte 3: Eckdaten des Events (aus dem Designkonzept) -->
          <div class="site-footer__spalte">
            <h2>Event</h2>
            <p>13. bis 14. März 2027<br>9 bis 17 Uhr</p>
            <p>Alte Kongresshalle München<br>Am Bavariapark 14<br>80339 München</p>
          </div>

          <!-- ▼ Spalte 4: Social Media. Den Kanal gibt es (noch) nicht, deshalb führen die Links
                 wie beim Livestream-Player auf die Startseiten von Instagram und YouTube.
                 target="_blank" = neuer Tab, rel="noopener noreferrer" = fremde Seite kann unsere nicht steuern -->
          <div class="site-footer__spalte">
            <h2>Folge uns</h2>
            <p><strong>@designteam_muenchen</strong></p>
            <a href="https://www.instagram.com/" class="mit-pfeil" target="_blank" rel="noopener noreferrer">Instagram<span class="nur-vorlesen"> (öffnet einen neuen Tab)</span></a>
            <a href="https://www.youtube.com/" class="mit-pfeil" target="_blank" rel="noopener noreferrer">YouTube<span class="nur-vorlesen"> (öffnet einen neuen Tab)</span></a>
          </div>

        </div>

        <!-- ▼ Unterste Zeile: Rechtliches und der Farbhinweis aus dem Stylescape -->
        <div class="site-footer__unten">
          <div class="innen">
            <nav aria-label="Rechtliches">
              <a href="impressum.html">Impressum</a>
              <a href="datenschutz.html">Datenschutz</a>
            </nav>
            <p>Schon gemerkt? Diese Seite wurde mit Blaubeere, Sahne, Kakao, Tomate, Butter und Minze gekocht.
              <span class="farbpunkte" aria-hidden="true">
                <i style="--punkt: var(--blaubeere)"></i><i style="--punkt: var(--sahne)"></i><i style="--punkt: var(--kakao)"></i><i style="--punkt: var(--tomate)"></i><i style="--punkt: var(--butter)"></i><i style="--punkt: var(--minze)"></i>
              </span>
            </p>
          </div>
        </div>
      </footer>
    `;
  }
}
customElements.define("dk-footer", DkFooter);
// #endregion
