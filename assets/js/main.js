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
