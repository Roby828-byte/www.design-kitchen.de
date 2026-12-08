// =========================================================
// SHOWTIME – Vorhang, der sich beim Scrollen öffnet
// Idee: Anna. Überarbeitet für alle Geräte.
//
// Ablauf:
// 1. Klasse "vorhang-an" setzen → erst dann wird die Scrollstrecke lang
//    und die Bühne klebt (ohne JavaScript bleibt der Vorhang einfach offen).
// 2. Beim Scrollen ausrechnen, wie weit man in der Strecke ist (0 bis 1).
// 3. Die Zahl als CSS-Variable --curtain-progress an die Bühne geben.
//    Das CSS schiebt damit die Vorhänge.
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    // #region ELEMENTE SUCHEN
    const strecke = document.querySelector(".showtime-scroll");   // ⬅ die lange Scrollstrecke
    const buehne  = document.querySelector(".showtime-stage");    // ⬅ die klebende Bühne

    if (!strecke || !buehne) {
        return;   // ⬅ nicht auf dieser Seite? Dann nichts tun
    }
    // #endregion


    // #region SONDERFÄLLE – wann der Vorhang einfach offen bleibt
    // ▼ Gleiche Bedingung wie unten in showtime.css:
    //   sehr flacher Bildschirm (Handy quer) oder "weniger Bewegung" im System eingestellt
    const ohneAnimation = window.matchMedia(
        "(max-height: 520px), (prefers-reduced-motion: reduce)"
    );
    // #endregion


    // #region VORHANG BERECHNEN
    let wartet = false;   // ⬅ verhindert, dass wir öfter rechnen, als der Bildschirm zeichnet

    function vorhangSetzen() {

        if (ohneAnimation.matches) {
            buehne.style.setProperty("--curtain-progress", "1");   // ⬅ ganz offen
            return;
        }

        // ▼ Wie weit ist der Anfang der Strecke schon über den oberen Bildschirmrand gescrollt?
        const gescrollt = -strecke.getBoundingClientRect().top;

        // ▼ Wie lang ist die Strecke, in der die Bühne klebt?
        const laenge = strecke.offsetHeight - buehne.offsetHeight;

        // ▼ Vorhang ist schon nach 75 % der Strecke ganz offen, danach kurz stehen bleiben
        let fortschritt = gescrollt / (laenge * 0.75);

        // ▼ Auf den Bereich 0 bis 1 begrenzen
        fortschritt = Math.max(0, Math.min(1, fortschritt));

        buehne.style.setProperty("--curtain-progress", fortschritt.toFixed(4));
    }

    function beimScrollen() {
        if (!wartet) {
            wartet = true;
            window.requestAnimationFrame(function () {
                vorhangSetzen();
                wartet = false;
            });
        }
    }
    // #endregion


    // #region START
    strecke.classList.add("vorhang-an");   // ⬅ ab jetzt: lange Strecke + klebende Bühne
    vorhangSetzen();

    window.addEventListener("scroll", beimScrollen, { passive: true });   // ⬅ passive = Scrollen bleibt flüssig
    window.addEventListener("resize", vorhangSetzen);   // ⬅ Handy gedreht? Neu rechnen
    ohneAnimation.addEventListener("change", vorhangSetzen);
    // #endregion

});
