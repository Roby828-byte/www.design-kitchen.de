# www.design-kitchen.de
Team 2: Anna, Eva und Robin

Schulprojekt: Microsite für das Designevent **design kitchen**, 13. und 14.3.2027, Alte Kongresshalle München.
Abgabe und Präsentation: **Di 15.12.2026, 8 Uhr**. Live unter **https://designkitchen-muc.de**

## Ordner

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | Die Startseite |
| `assets/css/style.css` | Gemeinsames CSS: Farb-Variablen, Schrift, Button, Seitenkopf, Label, Sticker, Header, Footer |
| `assets/fonts/` | Schriften This Blog und Nunito, beide selbst gehostet (keine Verbindung zu Google). Lizenz von Nunito: `Nunito-Lizenz-OFL.txt` |
| `assets/img/logo/` | Logos von Eva (`logo-zeile.png` im Header, `logo-gross.png` im Footer und auf der Startseite) |
| `assets/img/startseite/` | Evas Bilder der ersten Startseite (werden zurzeit nicht benutzt) |
| `assets/img/fotos/` | Getönte Fotos und Portraits (Kakao bis Sahne), erscheinen nach Klick auf den versteckten Knopf im Footer |
| `assets/img/fotos-farbig/` | Dieselben Fotos in Originalfarbe, gleicher Name und Ausschnitt. **Diese sind normal eingebunden** (siehe `docs/praesentation.md` Punkt 31) |
| `assets/img/sticker/` | 21 Sticker als SVG |
| `assets/img/icons/` | Zwei kleine Icons (Pfeil, Umdrehen) für Buttons und Links |
| `assets/js/layout.js` | **Header und Footer für alle Seiten** |
| `assets/js/main.js` | JavaScript für alle Seiten: Inhalte beim Scrollen einblenden |
| `assets/js/showtime.js` | Nur Showtime: Vorhang geht beim Scrollen auf |
| `docs/praesentation.md` | Notizen für die Präsentation: wie wir Probleme gelöst haben |
| `assets/videos/` | Videos (noch leer) |
| `docs/git-anleitung.md` | **Git und GitHub erklärt: bitte einmal lesen!** |
| `docs/inhalte_startseite.md` | Alle Texte aus dem Designkonzept (Programm, Infos, Impressum) |
| `docs/dk_stylescape_vorschau.jpg` | Unser Stylescape |
| `docs/dk_sticker_uebersicht.png` | Alle 21 Sticker auf einen Blick |

Dateinamen: am besten alles klein, keine Leerzeichen, keine Umlaute (`schreiben-auf-ipad.png` statt `schreiben auf ipad.png`). Sonst finden manche Rechner oder Server die Bilder nicht.

## Farben

| Name | Hex |
|---|---|
| Sahne | `#FFF4DF` |
| Blaubeere | `#4A69B3` |
| Kakao | `#4A3428` |
| Tomate | `#E8604C` |
| Butter | `#FFC857` |
| Minze | `#8FC9A3` |

## So arbeiten wir zusammen

**Die goldene Regel: Erst holen, dann arbeiten, dann hochladen.**

1. **Holen (Pull):** Bevor du anfängst, in VS Code links auf *Quellcodeverwaltung* und dann auf *Sync* (oder die Pfeile unten links in der blauen Leiste).
2. **Arbeiten:** Unten rechts auf *Go Live*. Die Seite öffnet sich im Browser und lädt beim Speichern neu.
3. **Speichern in Git (Commit):** In der Quellcodeverwaltung kurz reinschreiben, was du gemacht hast, z. B. `Programm-Abschnitt gestylt`, dann *Commit*.
4. **Hochladen (Push):** *Sync Changes* klicken. Jetzt haben es alle.

Weitere Regeln:

- **Oft und klein committen**, nicht alles erst am Abend.
- **Bilder und CSS mit hochladen!** Wenn `index.html` auf `bilder/…` oder `Kopie/stylesheet.css` zeigt, müssen diese Ordner auch im Repo sein, sonst sehen die anderen nur Text.
- **Jeder baut seinen Abschnitt** (siehe Tabelle). So gibt es kaum Konflikte.
- **Konflikt?** Kein Stress. VS Code zeigt beide Fassungen („Accept Current“ / „Accept Incoming“ / „Accept Both“). Kurz absprechen, dann committen.

## Sitemap

```
                         index.html (Startseite)
                                  │
   ┌──────────────┬───────────────┼───────────────┬──────────────┐
vortraege.html  workshops.html  programm.html  showtime.html  anmelden.html
 6 Referenten    3 Workshops     Tag 1 + Tag 2   Bühne frei     Formular

   Im Footer jeder Seite:  impressum.html  ·  datenschutz.html
```

Jede Seite bindet **zwei** CSS-Dateien ein: `assets/css/style.css` (gemeinsam: Farben, Schrift, Buttons, Header, Footer) und ihre eigene (z. B. `assets/css/vortraege.css`).

- **`style.css` nur nach Absprache ändern**, sie gilt für alle Seiten.
- **Header und Footer stehen nur EINMAL in `assets/js/layout.js`.** Jede Seite hat nur `<dk-header></dk-header>` und `<dk-footer></dk-footer>`. Änderung in `layout.js` = Änderung auf allen Seiten. Neue Seite ins Menü: in `layout.js` bei `MENUE` eine Zeile ergänzen.
- Jeder Abschnitt im Code ist mit `#region` markiert und lässt sich mit den Pfeilen links neben den Zeilennummern einklappen.

## Wer hat was gemacht

| Seite | HTML | CSS | Wer |
|---|---|---|---|
| Startseite | `index.html` | `startseite.css` | **gemeinsam**: erste Fassung und Logo von Eva, Aufbau nach unserem Mockup, Bausteine von allen Unterseiten |
| Vorträge | `vortraege.html` | `vortraege.css` | Anna (Flip-Cards) |
| Workshops | `workshops.html` | `workshops.css` | Robin |
| Programm | `programm.html` | `programm.css` | Anna |
| Showtime | `showtime.html` | `showtime.css`, `showtime.js` | Anna (Vorhang-Idee), für alle Geräte überarbeitet mit Robin |
| Anmelden | `anmelden.html` | `anmelden.css` | Robin |
| Impressum + Datenschutz | `impressum.html`, `datenschutz.html` | `style.css` | gemeinsam |
| Header, Footer, `style.css` | alle Seiten | `style.css` | gemeinsam |
| Logos | `assets/img/logo/` | | Eva |
| Stylescape (Farben, Schriften, Sticker-Stil) | `docs/` | | gemeinsam (Teamarbeit) |

Am Schluss haben wir alle Seiten **zusammen überarbeitet**, damit Schrift, Farben, Buttons und Abstände überall gleich sind.

## Einrichtung (einmalig pro Person)

1. Einladung zum Repo annehmen (Mail von GitHub).
2. [VS Code](https://code.visualstudio.com/) und [Git](https://git-scm.com/downloads) installieren.
3. VS Code → *Quellcodeverwaltung* → *Clone Repository* → *Clone from GitHub* → anmelden → `www.design-kitchen.de` wählen → Speicherort aussuchen → *Open*.
4. Erweiterung **Live Server** von *Ritwick Dey* installieren (VS Code schlägt sie unten rechts vor). Sie macht den Knopf **Go Live**. Nicht verwechseln mit *Live Preview* oder *Live Share* von Microsoft.
5. Einmal im Terminal von VS Code (*Terminal → New Terminal*):
   ```bash
   git config --global user.name "Vorname Nachname"
   git config --global user.email "eure-github-mail@beispiel.de"
   ```
