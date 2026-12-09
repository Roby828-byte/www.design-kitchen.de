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
