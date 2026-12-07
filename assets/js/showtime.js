/* =========================================
   DESIGN KITCHEN - SHOWTIME
   Scrollgesteuerter Vorhang
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const scrollSection = document.querySelector(".showtime-scroll");
    const stage = document.querySelector(".showtime-stage");

    if (!scrollSection || !stage) {
        return;
    }

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let ticking = false;

    function updateCurtain() {

        if (reducedMotion.matches) {
            stage.style.setProperty("--curtain-progress", "1");
            return;
        }

        // Position der Sektion im Browser
        const rect = scrollSection.getBoundingClientRect();

        // Scrollstrecke innerhalb der Sektion
        const scrollDistance = Math.max(
    1,
    window.innerHeight * 0.35
);

        if (scrollDistance <= 0) {
            stage.style.setProperty("--curtain-progress", "1");
            return;
        }

        // Bereits gescrollte Strecke
        const scrolled = -rect.top;

       // Vorhang öffnet sich bereits nach 15 % der Scrollstrecke
let progress = scrolled / scrollDistance;

        progress = Math.max(0, Math.min(1, progress));

        // Fortschritt an CSS übergeben
        stage.style.setProperty(
            "--curtain-progress",
            progress.toFixed(4)
        );
    }

    function requestUpdate() {

        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateCurtain();
                ticking = false;
            });

            ticking = true;
        }
    }

    window.addEventListener("scroll", requestUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestUpdate);

    reducedMotion.addEventListener("change", requestUpdate);

    // Anfangszustand
    updateCurtain();

});
