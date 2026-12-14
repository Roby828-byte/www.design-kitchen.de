# Notizen für die Präsentation

Hier sammeln wir alles, was wir bei der Präsentation erklären wollen: **Wie haben wir Probleme gelöst?**

---

## 1. Zusammenarbeit mit Git und GitHub

**Problem:** Drei Leute arbeiten gleichzeitig an einer Website. Wie verhindern wir, dass Dateien hin- und hergeschickt werden und Änderungen verloren gehen?

**Lösung:** Ein gemeinsames Repository auf GitHub. Jeder arbeitet in VS Code auf seinem eigenen Rechner, speichert Zwischenstände als **Commit** und tauscht sie per **Sync** aus.

- Jede Änderung ist nachvollziehbar: wer, was, wann (auf GitHub unter *Commits*).
- Jeder hat seine eigene Seite und CSS-Datei → kaum Konflikte.
- Details: `docs/git-anleitung.md`

---

## 2. Header und Footer nur einmal bauen (Web Components)

**Problem:** Unsere Website hat 8 Seiten. Header und Footer sollen überall gleich sein. Wenn wir sie in jede Datei kopieren, müssen wir jede Änderung 8-mal machen – und vergessen bestimmt mal eine.

**Lösung:** Wir haben zwei **eigene HTML-Tags** gebaut: `<dk-header>` und `<dk-footer>`.

- Der Code von Header und Footer steht **nur einmal** in `assets/js/layout.js`.
- Jede Seite schreibt nur noch:
  ```html
  <dk-header></dk-header>
  ...
  <dk-footer></dk-footer>
  ```
- JavaScript ersetzt diese Tags beim Laden der Seite durch den echten Header und Footer.
- **Einmal ändern = auf allen Seiten geändert.**

**Wie heißt die Technik?** *Custom Elements*, ein Teil der *Web Components*. Das ist ein offizieller Web-Standard, den alle modernen Browser können. Große Websites (z. B. GitHub selbst) nutzen ihn.

**Extra-Funktionen, die wir dabei eingebaut haben:**
- Die **aktuelle Seite wird im Menü automatisch hervorgehoben**. Das Skript liest die Adresse (`location.pathname`) und markiert den passenden Link mit `aria-current="page"`.
- Das Menü steht in einer **Liste** (`MENUE`) – neue Seite = eine Zeile ergänzen.
- Auf dem **Handy** wird das Menü zu einem „Menü“-Knopf, der die Links auf- und zuklappt.

**Andere Lösungen, die es gegeben hätte:**

| Lösung | Warum nicht? |
|---|---|
| In jede Seite kopieren | 8-mal ändern, fehleranfällig |
| Mit `fetch()` eine `header.html` nachladen | Funktioniert nicht, wenn man die Datei per Doppelklick öffnet |
| PHP-Includes | Braucht einen Webserver mit PHP |
| Website-Generator (z. B. Eleventy) | Zu viel Technik für unser Projekt |

---

## 3. Gemeinsames Design über CSS-Variablen

**Problem:** Alle sollen dieselben Farben und Formen benutzen.

**Lösung:** In `assets/css/style.css` stehen unsere sechs „Zutaten“ als **Variablen**, z. B. `--tomate: #E8604C;`. Im CSS schreiben wir dann `color: var(--tomate);`. Ändert man den Wert einmal, ändert er sich überall.

---

## 4. Code-Ordnung mit Regions

Jeder Abschnitt im Code ist mit `#region … #endregion` markiert. In VS Code kann man ihn mit den Pfeilen links **einklappen**. So findet sich jeder schnell zurecht.

---

## 5. Wenn sich CSS-Dateien gegenseitig stören (Spezifität)

**Problem:** Die Startseite lädt zwei CSS-Dateien: die gemeinsame `style.css` und Evas `stylesheet.css`. Evas Regel `p { color: Kakao; }` galt plötzlich auch im Footer. Ergebnis: braune Schrift auf brauner Leiste, also unsichtbar.

**Lösung:** In `style.css` gibt es einen Abschnitt `SCHUTZ`. Dort stehen **genauere** Regeln wie `.site-footer p { color: Sahne; }`.

**Warum gewinnt die?** Der Browser entscheidet nach **Spezifität** (wie genau eine Regel ist):
- `p` → nur ein Tag → schwach
- `.site-footer p` → Klasse + Tag → stärker, gewinnt

----
### Vortragsseite – Anna

- Sechs Speaker-Karten mit Portraitbildern und Biografien umgesetzt.
- Flip-Effekt mit CSS: Karten drehen sich beim Hover um 180°.
- Lange Beschreibungstexte sind auf der Rückseite scrollbar.
- Responsive Design mit CSS Grid und Media Queries.
- Gemeinsame style.css sowie Header und Footer eingebunden.
- CSS-Fehler behoben und Darstellung lokal getestet.

  ---

  ### Programmseite – Gestaltung

- Programmübersicht für beide Veranstaltungstage gestaltet.
- Tagesauswahl mit anklickbaren Karten umgesetzt.
- Programmpunkte mit Uhrzeiten und farbigen Karten dargestellt.
- Design-Kitchen-Farbpalette, Rahmen und Schatten verwendet.
- Responsive Design mit CSS Grid und Media Queries.
- Gemeinsamen Header und Footer beibehalten.
- CSS-Verknüpfung korrigiert und Darstellung lokal getestet.

  ---
  ### Showtime-Seite – Vorhanganimation

- Showtime-Seite passend zum Design-Kitchen-Stil gestaltet.
- Zweiteiligen Bühnenvorhang mit HTML und CSS umgesetzt.
- Scrollgesteuerte Öffnung mit JavaScript programmiert.
- Vorhangbewegung an die Scrollposition gekoppelt.
- Scrollverhalten optimiert und Abschneiden der Inhalte behoben.
- Responsive Gestaltung für verschiedene Bildschirmgrößen.
- Gemeinsamen Header und Footer beibehalten.

  ---

Erst wenn zwei Regeln gleich genau sind, gewinnt die, die **später** geladen wird.

---

## 6. Formular ohne Server, aber gut bedienbar

**Problem:** Die Anmeldeseite soll wie ein echtes Formular aussehen und sich so anfühlen, verschicken muss sie aber nichts.

**Lösung (nur HTML und CSS, kein JavaScript):**
- **`<fieldset>` und `<legend>`** gliedern das Formular in vier Schritte.
- **`<label for="…">`** gehört zu einem Feld. Klick auf den Text setzt den Cursor ins Feld, und Screenreader lesen die Beschriftung vor.
- **`required`** und **`type="email"`**: Der Browser prüft selbst, ob ein Pflichtfeld leer ist oder das @ fehlt.
- **Radio-Buttons als Karten:** Die runden Kreise sind unsichtbar, sichtbar ist nur die Karte. Mit `input:checked ~ .option__inhalt` färbt CSS die ausgewählte Karte dunkel, ganz ohne JavaScript.
- **`:has()`**: `.option--karte:has(input:checked)` heißt „die Karte, in der ein angehakter Knopf steckt“. Ein ziemlich neuer CSS-Selektor.
- **Workshops je nach Tag:** Wer beide Tage kommt, wählt zwei Workshops (Samstag und Sonntag), wer nur einen Tag kommt, sieht nur diesen Tag. Gesteuert mit `.formular:has(input[value="samstag"]:checked) .workshop-tag--so { display: none; }`.
- **Doppelt buchen verhindern:** Ist ein Workshop am Samstag gewählt, wird er am Sonntag grau und nicht mehr anklickbar (`pointer-events: none`). Dafür stehen zwei `:has()` hintereinander: „beide Tage gewählt“ **und** „dieser Workshop am anderen Tag gewählt“.
- **Aufklappen ohne JavaScript:** Das Textfeld für die Showtime-Idee erscheint erst, wenn man den Haken setzt: `.schritt--showtime:has(input:checked) .feld--idee { display: block; }`

---

## 7. Gemeinsame Bausteine statt doppeltem Code

Seitenkopf mit Bogenkante, Label-Schild, heller Button und Deko-Sticker stehen **einmal** in `style.css`. Jede Seite mit `<section class="seitenkopf">` bekommt automatisch den blauen Kopf. Das ist dasselbe Prinzip wie bei den CSS-Variablen: einmal festlegen, überall benutzen.

---

## 8. Mobile First (Anmeldeseite)

**Idee:** Erst fürs Handy bauen, dann für größere Bildschirme erweitern. Die meisten Besucher kommen übers Handy.

**So ist `anmelden.css` aufgebaut:**
- Oben stehen die Regeln fürs Handy: alles untereinander, großer Knopf über die ganze Breite (gut mit dem Daumen zu treffen).
- `@media (min-width: 600px)`: **ab** Tablet-Breite Name und E-Mail nebeneinander, Workshops als 2 × 2 Karten.
- `@media (min-width: 1024px)`: **ab** Laptop-Breite Formular links, Ticket rechts. Das Ticket bleibt beim Scrollen stehen (`position: sticky`).

**Unterschied zu vorher:** Früher hieß es `max-width` („bis 900 px das hier ändern“), also Desktop zuerst und fürs Handy zurückbauen. Jetzt heißt es `min-width` („ab 600 px das hier dazu“). Das Handy bekommt nur, was es braucht.

**Kleine Handy-Details:**
- Eingabefelder mit mind. 16 px Schrift, sonst zoomt das iPhone beim Tippen rein.
- `type="email"` und `autocomplete` zeigen die passende Tastatur und schlagen Name und Mail vor.
- Getestet von 320 px bis 1440 px Breite: nichts ragt über den Rand.

---

## 9. Showtime-Vorhang für alle Geräte (Anna + Robin)

**Problem vorher:** Der Vorhang lag über dem ganzen, sehr langen Inhalt. Am Handy sah man beim Laden nur rote Fläche, der Vorhang ging erst auf, als die Überschrift schon weggescrollt war, und Reste des Vorhangs verdeckten den Text am Rand.

**Lösung:**
- **Scrollstrecke + `position: sticky`:** Die Bühne klebt oben am Bildschirm, während man durch eine extra lange Strecke scrollt. Erst danach geht die Seite normal weiter.
- **JavaScript rechnet nur eine Zahl aus** (0 = zu, 1 = offen) und gibt sie als CSS-Variable `--curtain-progress` weiter. Das CSS schiebt damit die Vorhänge: `translateX(calc(var(--curtain-progress) * (var(--rest) - 100%)))`.
- **Auf der Bühne steht nur Überschrift, Text und Knopf**, damit es auf jeden Bildschirm passt. Foto, Zeiten und Social Media kommen danach.
- **Schild „Scrollen ↓“** auf dem geschlossenen Vorhang, damit man weiß, was zu tun ist.
- **Sonderfälle:** Ohne JavaScript, bei Handy quer (wenig Höhe) und bei der Systemeinstellung „Bewegung reduzieren“ bleibt der Vorhang einfach offen.
- Getestet von 320 px bis 1920 px Breite und im Querformat.

**So erklären wir es der Klasse (in 4 Sätzen):**
1. Die Showtime-Seite ist am Anfang extra lang (eine „Scrollstrecke“). Die Bühne klebt dabei oben fest (`position: sticky`), man scrollt also, aber die Bühne bleibt stehen.
2. JavaScript schaut bei jedem Scrollen nach, wie weit man schon in dieser Strecke ist, und macht daraus eine Zahl von 0 (ganz am Anfang) bis 1 (fertig).
3. Diese Zahl gibt es als CSS-Variable `--curtain-progress` an die Bühne weiter.
4. Das CSS schiebt die beiden Vorhänge mit dieser Zahl zur Seite: bei 0 sind sie zu, bei 1 offen, dazwischen halb. Deshalb bewegt sich der Vorhang genau mit dem Finger bzw. Mausrad.

**Vergleich mit der Startseite:** Dort ist es einfacher. Sobald die Bühne in den Bildschirm kommt, bekommt sie die Klasse `ist-da` (`main.js`, IntersectionObserver), und CSS lässt die Vorhänge in 2,4 Sekunden aufgleiten (`transition`). Kein Rechnen, nur „an/aus“.

**Wichtige Zeilen zum Zeigen:**
- `showtime.js`: `fortschritt = gescrollt / (laenge * 0.75)` und `buehne.style.setProperty("--curtain-progress", ...)`
- `showtime.css`: `transform: translateX(calc(var(--curtain-progress) * (var(--rest) - 100%)))`

---

## 10. Startseite gemeinsam neu gebaut

**Idee:** Die Startseite zeigt von jeder Unterseite ein Stück. Deshalb benutzt sie dieselben Bausteine:

| Auf der Startseite | Kommt von |
|---|---|
| Programmzeilen mit Uhrzeit-Schild und Sticker | `programm.html` (Anna), Baustein `.zeile` in `style.css` |
| Eckdaten mit gestricheltem Abriss | Ticket auf `anmelden.html` (Robin) |
| Workshop-Karten mit Foto | `workshops.html` (Robin) |
| Sprecherkarten | Vorderseite der Flip-Cards auf `vortraege.html` (Anna) |
| Bühne mit Vorhang | `showtime.html` (Anna) |
| Logo und erste Hero-Idee | Eva |

**Aufbau wie im Mockup:** Hero (Logo, Claim, Fotos, Live-Stern) > Eckdaten-Ticket > Programm > Workshops > Vorträge > Showtime > Footer.

**Neue Technik:**
- **Tage auf- und zuklappen mit `<details>` und `<summary>`:** Das kann der Browser von selbst, ganz ohne JavaScript. In Chrome klappt es zusätzlich weich auf (`::details-content` und `interpolate-size`).
- **Einblenden beim Scrollen:** `main.js` benutzt einen *IntersectionObserver*. Er meldet, wenn ein Element in den Bildschirm kommt, dann bekommt es die Klasse `ist-da`. Die Bewegung selbst macht CSS. Die Programmzeilen kommen nacheinander, weil jede eine kleine Verzögerung bekommt.
- **Ohne JavaScript bleibt nichts unsichtbar:** Versteckt wird nur, wenn `<html>` die Klasse `js` hat (setzt `layout.js`).
- **Ruhige Animationen:** Alle benutzen dieselbe weiche Kurve `--weich` und sind eher langsam (0,7 bis 2,4 Sekunden). Bei „Bewegung reduzieren“ im System ist alles aus.

---

## 11. Einheitliche Typografie

**Problem vorher:** Jede Seite hatte eigene Überschriften (mal Nunito, mal This Blog, verschiedene Größen und Schatten).

**Lösung:** Nur noch zwei Überschrift-Bausteine in `style.css`, beide wie im Stylescape (This Blog, Kontur in Kakao, harter Schatten nach unten):
- `.schriftzug` = Seitentitel (h1), wächst mit `clamp(52px, 11vw, 104px)`
- `.titel` = Abschnittstitel (h2), Füllfarbe pro Abschnitt über `--fuellung`

Fließtext ist am Handy 18 / 28 px und ab 900 px 20 / 31 px. Kontur und Schatten sind in `em` angegeben, damit sie immer im gleichen Verhältnis zur Schriftgröße bleiben (ca. 5 % und 7 %).

---

## 12. Flip-Cards: Rahmen dreht sich mit (Vorträge)

**Problem:** Beim Umdrehen der Karte drehte sich nur der Inhalt. Rahmen und Schatten saßen außen auf `.flip-card` und blieben stehen.

**Lösung:** Rahmen und Schatten sitzen jetzt auf Vorder- **und** Rückseite. Die äußere Karte gibt nur noch Platz und `perspective` (räumliche Tiefe). Die Drehung dauert 1 Sekunde mit weicher Kurve statt hektisch.

---

## 13. Bilder heller getönt

**Problem:** Die Fotos waren sehr dunkel (viel fast schwarzes Kakao), und beim Foto mit Stift und Schrift war der Ausschnitt schlecht.

**Lösung:** Alle Fotos und Portraits neu aus den Originalen gerechnet: gleicher Stil (Kakao bis Sahne), aber die dunkelsten Stellen sind etwas angehoben. Neue Ausschnitte (4:3), beim Schrift-Workshop sind jetzt Stift und Buchstaben ganz drauf.

---

## 14. Header schwebt über der Seite

`<dk-header>` hat `position: sticky` und `height: 0`. Er nimmt also keinen Platz weg, die blaue Fläche geht bis ganz nach oben, und trotzdem bleibt die Navigation beim Scrollen sichtbar. Damit Sprungziele (`#programm`) nicht unter dem Header landen: `scroll-padding-top` auf `<html>`.

---

## 15. Schrift selbst hosten statt Google Fonts (Datenschutz)

**Problem:** Nunito kam von Google Fonts. Dabei lädt jeder Besucher die Schrift von Google-Servern, und Google bekommt seine IP-Adresse. Das ist in Deutschland ohne Einwilligung problematisch (DSGVO).

**Lösung:** Die Schriftdatei liegt jetzt bei uns in `assets/fonts/` und wird in `style.css` mit `@font-face` eingebunden, genau wie This Blog. Die drei `<link>`-Zeilen zu Google sind aus allen Seiten raus.
- Nunito ist eine **variable Schrift**: Eine Datei enthält alle Stärken von 400 bis 900 (`font-weight: 400 900`).
- `unicode-range` teilt die Schrift in zwei Dateien: normale Buchstaben inkl. ä, ö, ü, ß und Sonderbuchstaben. Die zweite Datei lädt der Browser nur, wenn so ein Buchstabe auf der Seite vorkommt.
- Nunito steht unter der SIL Open Font License und darf frei benutzt werden. Die Lizenz liegt neben der Datei.

---

## 16. Header verschwindet beim Runterscrollen

**Idee:** Beim Lesen stört der Header, beim Zurückscrollen will man ihn wieder haben (so machen es viele Apps).

**Lösung in `layout.js`:** Wir merken uns die letzte Scroll-Position (`vorher`). Ist die neue Position größer, scrollt man runter: Der Header bekommt die Klasse `ist-weg`. Ist sie kleiner, scrollt man hoch: Klasse weg. Das Wegfahren macht CSS mit `translate` und einer weichen `transition`.
- Kleine Wackler unter 8 px werden ignoriert, sonst zappelt der Header.
- Ganz oben (unter 150 px) und bei offenem Handy-Menü bleibt er immer sichtbar.
- Mit der Tab-Taste kommt er auch zurück (`focusin`), damit die Seite mit Tastatur bedienbar bleibt.

---

## 17. Ein „Sei dabei!“ für alle Seiten

Vorher hatte jede Seite unten einen eigenen Anmelde-Kasten (Vorträge, Workshops, Programm), alle etwas anders. Jetzt steht „Sei dabei!“ **einmal** im Footer in `layout.js` und erscheint auf jeder Seite gleich. Nur auf der Anmeldeseite nicht, da ist man ja schon (`AKTUELLE_SEITE === "anmelden.html"`).

---

## 18. „Linie halten“ mit Subgrid (Workshop-Karten und Programm)

**Problem:** Die drei Workshop-Karten haben unterschiedlich lange Titel („Illustrieren für die Duolingo-App“ braucht zwei Zeilen). Dadurch standen Unterzeile und rote Buttons auf verschiedenen Höhen. Im Programm war es ähnlich: Samstag hat eine zweizeilige Namensliste, die Zeilen waren dort höher als am Sonntag.

**Lösung:** CSS Grid mit `subgrid`. Das große Raster legt die Zeilen fest, die Karten (bzw. die beiden Tage) übernehmen sie mit `grid-template-rows: subgrid`. Jede Zeile ist dann so hoch wie der höchste Inhalt in dieser Zeile, über alle Karten hinweg.
- Workshop-Karten: 4 Zeilen (Foto | Titel | „mit …“ | Button). Titel, Unterzeile und Button stehen in allen drei Karten exakt auf einer Höhe.
- Programm (ab 1100 px, beide Tage nebeneinander): 1 Zeile Kopf + 7 Zeilen mit `1fr`. `1fr` heißt hier: alle Zeilen gleich hoch. Samstag hat nur 6 Punkte, dort bleibt die 7. Zeile leer.
- So erklären wir es: „Subgrid ist wie ein gemeinsames Linienblatt. Jede Karte schreibt auf denselben Linien.“

---

## 19. Pop-up nach der Anmeldung mit `<dialog>`

Nach „Verbindlich anmelden“ öffnet sich ein Pop-up: „Du bist dabei, [Vorname]!“. Dafür gibt es in HTML das Element `<dialog>`. `main.js` öffnet es mit `showModal()`.
- Der Browser macht vieles selbst: dunkler Hintergrund (`::backdrop`), Esc schließt, die Tastatur bleibt im Pop-up.
- Der Vorname ist das erste Wort aus dem Namensfeld. Wir setzen ihn mit `textContent` ein, nicht mit `innerHTML`. So kann niemand über das Formular HTML in die Seite schmuggeln.
- Nach dem Schließen ersetzt die Danke-Karte das Formular.
- Es wird keine echte E-Mail verschickt (kein Server). Das Pop-up zeigt, wie es bei einer echten Anmeldung wäre.

---

## 20. Showtime: blauer Kopf wie überall, dann die Bühne

Feedback: Die Seite sah anders aus als alle anderen, oben waren die Vorhang-Bögen ungleich abgeschnitten und unten lag ein schwarzer Balken.
- Oben steht jetzt derselbe blaue Seitenkopf wie auf allen Unterseiten, nur mit anderen Stickern (Scheinwerfer, Funkeln).
- Darunter die Bühne. Der Vorhang bleibt zu, solange man den Kopf sieht, und geht auf, sobald die Bühne oben ankommt (showtime.js musste dafür nicht geändert werden).
- Die Bögen sind mit `background-position: center` ausgerichtet: Das Muster startet in der Mitte, links und rechts ist es gleich angeschnitten.
- Statt des schwarzen Balkens laufen die offenen Vorhänge links und rechts im Livestream-Teil weiter bis zum Footer (`::before` und `::after`). Die Falten haben dieselbe Breite (44 px), damit sie nahtlos weiterlaufen.

---

## 21. Kein weißer Streifen mehr vor dem Footer

Der Footer hatte `margin-top: 22px` für seine Bögen. In diesem Abstand sah man den hellen Seitenhintergrund, das fiel nach dunklen Abschnitten (Bühne) als weißer Streifen auf. Jetzt hat der Footer keinen Abstand mehr: Die Bögen ragen in den Abschnitt davor, zwischen den Bögen sieht man dessen Farbe.

---

## 22. Firefox: Bild mit `aspect-ratio` im Subgrid

**Problem:** In Firefox waren die Workshop-Karten über 1100 px hoch statt knapp 500 px, in Chrome und Safari passte alles. Ursache: Das Foto hat `aspect-ratio: 4 / 3` und sitzt in einer Subgrid-Zeile. Firefox rechnet die Zeilenhöhe dabei falsch und bläht alle Zeilen auf. Wir haben sieben Varianten ausprobiert, nur eine feste Höhe hat geholfen.

**Lösung:** Wir rechnen die Bildhöhe selbst aus. Das Raster der Karten ist ein „Container“ (`container-type: inline-size`). Dann heißt `100cqi` „100 % der Containerbreite“. Daraus ergibt sich die Breite einer Karte und mal 0,75 die Höhe (4 : 3). Das Ergebnis sieht in allen Browsern gleich aus.

---

## 23. Sticker unter dem Header

Die Sticker oben auf den Seiten ragten in den schwebenden Header. Sie sitzen jetzt etwas tiefer, und die Startseite hat oben mehr Platz. Gemessen bei allen Größen: mindestens 17 px Luft zwischen Header und Sticker.

---

## 24. Handy-Menü als blaues Vollbild

Vorher klappte am Handy nur eine schlichte Liste in der hellen Header-Pille auf. Jetzt füllt das Menü den ganzen Bildschirm in Blaubeere:
- große Links in This Blog mit Kontur, je ein Sticker davor, gestrichelte Linien dazwischen (wie der Abriss beim Ticket)
- die aktuelle Seite in Gelb, darunter ein großer Anmelden-Button und Datum und Ort
- Der Knopf heißt dann „Schließen ✕“. Esc oder ein Klick auf einen Link schließen das Menü auch.
- Die Seite dahinter scrollt nicht mit (`html.menue-offen { overflow: hidden }`).
- Technik: Es ist dieselbe `<nav>` wie am Desktop. Am Handy ist sie `position: fixed` über den ganzen Bildschirm, mit `z-index: -1` liegt sie hinter der Pille, so bleiben Logo und Knopf sichtbar. Ab 900 px ist sie wieder die normale Leiste.
- Stolperfalle: Am Desktop waren die Links plötzlich unsichtbar. In einer Flex-Box wirkt `z-index` auch ohne `position`, die Links lagen hinter der Pille. Lösung: am Desktop `z-index: auto`.
- Logo optisch mittig: Das „g“ im Logo hat eine Unterlänge, dadurch standen die Buchstaben zu hoch in der Pille. `translate: 0 10%` rückt das Bild um 10 % seiner Höhe nach unten, jetzt ist oben und unten gleich viel Luft (gemessen: 19,6 / 19,5 px).

---

## 25. Footer kompakter, mit Copyright

Am Handy standen vorher vier Blöcke untereinander, das war sehr lang. Jetzt ein 2 × 2-Raster mit `grid-template-areas` (Raster mit Namen):
- oben: Logo | Folge uns, darunter: Seiten | Event
- Am Desktop gilt eine Zeile mit vier Feldern: `"marke seiten event social"`. Nur diese Zeile ändert sich, der HTML-Code bleibt gleich.
- Unten neu: „© 2026 design kitchen“ neben Impressum und Datenschutz.
- Der Instagram-Name darf mit `<wbr>` nach dem Unterstrich umbrechen, sonst passt er am kleinen Handy nicht.

---

## 26. Programm am Handy einklappbar

Wie auf der Startseite: Jeder Tag hat einen runden +/×-Knopf, ein Klick auf den blauen Kopf klappt ihn auf oder zu. Am Anfang ist der Samstag offen und der Sonntag zu. Die Knöpfe „Tag 1“ / „Tag 2“ klappen ihren Tag auf, bevor die Seite hinspringt.
- Ab 1100 px stehen beide Tage immer offen nebeneinander, der Knopf ist ausgeblendet.
- Ohne JavaScript ist alles offen (der Knopf erscheint nur mit der Klasse `.js`).
- Für Screenreader: `aria-expanded` am Knopf sagt, ob der Tag offen ist.

---

## 27. Live-Player hebt sich von der Bühne ab

Die Leiste unter dem Live-Bild war braun auf braun und schwer zu lesen. Jetzt ist sie Butter-Gelb mit dunkler Schrift (wie eine Einblendung im Fernsehen), und der Player hat einen hellen Rahmen in Sahne.

---

## 28. Versionsnummer gegen alte CSS im Browser-Cache

**Problem:** Nach einem Push sah die Seite mehrmals kaputt aus, obwohl online alles stimmte: Safari ohne CSS, Menü unsichtbar, Sticker im Header. GitHub Pages erlaubt Browsern, CSS und JS 10 Minuten lang zu behalten (`cache-control: max-age=600`). Ein normales Neuladen holt nur die HTML-Seite neu, die CSS kommt weiter aus dem Speicher. Neue HTML + alte CSS passen nicht zusammen.

**Lösung:** Hinter jede CSS- und JS-Datei kommt eine Versionsnummer, z. B. `style.css?v=20261210b`. Für den Browser ist das eine neue Adresse, also lädt er die Datei frisch. Nach jeder Änderung an CSS oder JS zählen wir die Nummer in allen HTML-Dateien hoch. Der Server ignoriert den Teil nach dem `?`, die Datei selbst bleibt gleich.

---

## 29. Flipkarten: Klick dreht um, nochmal Klick dreht zurück

**Problem (Feedback Eva):** Die Karten drehten sich nur bei `:hover` oder `:focus-within`. Nach einem Klick auf „Mehr über …“ behielt der Link den Fokus, die Karte blieb umgedreht. Am Handy drehte sie sich erst zurück, wenn man auf eine andere Karte tippte.

**Lösung:** Die Karte merkt sich ihren Zustand selbst. `main.js` setzt beim Klick die Klasse `ist-gedreht`, der nächste Klick nimmt sie wieder weg. Das Drehen selbst macht weiter das CSS (`rotateY(180deg)`).
- Ein Klick auf den Link auf der Rückseite öffnet nur den Link und dreht nicht (`e.target.closest("a")`).
- „Mehr erfahren“ ist jetzt ein echter `<button>`, auf der Rückseite gibt es einen runden ✕-Knopf. Beides geht mit der Tastatur, Esc dreht auch zurück.
- `inert` sperrt die gerade versteckte Seite: Die Tab-Taste springt nicht auf unsichtbare Links, der Screenreader liest nur die sichtbare Seite vor. Wichtig ist die Reihenfolge: erst die neue Seite freigeben und den Fokus rüberholen, dann die alte sperren.
- Ohne JavaScript dreht sich die Karte wie früher bei Hover oder Fokus.

---

## 30. Startseite: Collage und Sticker im Kopfbereich

Feedback Eva und Robin, in zwei Runden:
1. Das große Bild mit dem Gespräch soll weiter nach oben.
2. Das Mikrofon-Bild soll wieder leicht ins Gesprächs-Bild ragen, die Kamera sitzt in der Ecke dazwischen. Die Palette über dem Schriftzug braucht mehr Abstand.

Umsetzung:
- **Ab 900 px** (Fotos neben dem Text): Gesprächs- und Mikrofon-Bild rücken um 12 % der Rahmenhöhe nach oben (`top: -12%` bzw. `bottom: 12%`), am Desktop sind das 58 px. Das Gesprächs-Bild ragt dabei oben aus dem Rahmen. Das Schrift-Bild bleibt stehen. Kamera und Stift wandern mit und sitzen jeweils an einer Bildecke.
- **Handy und Tablet hochkant** (Fotos unter den Buttons): Hier darf nichts nach oben ragen, sonst landet das Bild in den Buttons. Die Werte sind deshalb so umgerechnet, dass das Gesprächs-Bild oben am Rahmen beginnt und alles andere im gleichen Verhältnis darunter liegt. Die Anordnung sieht in jeder Größe gleich aus.
- **Palette:** Am Desktop sitzt sie rechts neben dem „n“ statt über dem „g“ (`left: calc(min(100%, 460px) * .94)`, also 94 % der Logobreite). Am Handy sitzt sie höher und etwas weiter rechts.
- **Messen statt schätzen:** Der Abstand zwischen Sticker und Schriftzug wurde pixelgenau gemessen. Ein Skript zeichnet beide Bilder in ein Canvas und vergleicht nur die sichtbaren Pixel, nicht die Rahmen der Bilder. Vorher lag die Palette am Desktop 12 px im Schriftzug, am Handy bis zu 11 px. Jetzt hat sie überall Luft.
- **Ein Fehlversuch:** Abstand über der Collage mit `margin-top` in Prozent. Mit festem Seitenverhältnis im Grid rechnet der Browser die Zeile dann zu niedrig, und die Fotos ragten unten ins Ticket.

Nachtrag 14.12. (Robin, zwei Runden): Mikrofon-Bild insgesamt 8 % nach links und 7 % nach oben (am Desktop ca. 45 und 34 px), die Kamera wandert mit. Damit ist die Collage am Desktop stimmig: Das Mikrofon ragt deutlich ins Gesprächs-Bild, zur Schrift links bleibt überall Luft (gemessen auf allen Breiten, knappster Abstand 23 px am iPad quer). Damit am Handy nichts über den Bildschirmrand ragt, steht dort `left: max(-4%, 6px - (100vw - 100%) / 2)`: `max()` nimmt den größeren Wert, also höchstens bis kurz vor den Rand. `(100vw - 100%) / 2` ist der Abstand der Collage zum Bildschirmrand (`100%` ist bei `left` die Breite der Collage, sie steht bis 900 px mittig).

---

## 31. Versteckter Knopf: der Tomaten-Punkt macht alles schwarz-weiß

**Idee (Robin):** Unten im Footer steht „Schon gemerkt? Diese Seite wurde mit Blaubeere, Sahne, Kakao, Tomate, Butter und Minze gekocht.“ mit sechs Farbpunkten. Der vierte, rote Punkt (Tomate) ist ein versteckter Knopf. Die Fotos sind normal in Originalfarbe. Ein Klick und alle Fotos der Seite werden schwarz-weiß (in unserer Tönung Kakao bis Sahne), der nächste Klick macht sie wieder farbig. Nach dem Neuladen ist alles wieder farbig.

Erst war es andersherum gebaut (normal getönt, Klick macht farbig). Robin hat es am 14.12. umgedreht: Die Seite wirkt mit Farbfotos lebendiger, die Tönung ist jetzt die Überraschung.

**Umsetzung:**
- **Zwei Fassungen mit genau gleichem Ausschnitt:** Die Farbfotos liegen in `assets/img/fotos-farbig/`, die getönten mit gleichem Dateinamen in `assets/img/fotos/`. Aus einer getönten Datei lässt sich keine Farbe zurückholen, deshalb sind die Farbfassungen aus den Originalen neu gerechnet. Den Ausschnitt hat ein Skript gesucht: Es vergleicht das Helligkeitsmuster des getönten Bildes mit dem Original (Kreuzkorrelation) und findet so Lage und Größe auf den Pixel genau. Beim Umschalten springt deshalb nichts.
- **Knopf, der nicht wie einer aussieht:** Der Punkt ist ein echter `<button>` mit denselben Maßen und Farben wie die anderen Punkte. Nur wer mit der Maus drüberfährt, merkt es: Hand-Zeiger, der Punkt wird etwas größer. Am Handy ist die Tippfläche unsichtbar größer (`::after` mit `inset: -8px -2px`). Für Screenreader heißt er „Fotos schwarz-weiß zeigen“, `aria-pressed` sagt, ob er an ist.
- **Tauschen in `main.js`:** Jedes Foto merkt sich beim ersten Klick seinen farbigen Pfad (`data-farbig`). Der Pfad der getönten Fassung entsteht, indem `img/fotos-farbig/` gegen `img/fotos/` getauscht wird. Erst werden alle neuen Bilder im Hintergrund geladen (`new Image()` und `decode()`), dann wechseln alle gleichzeitig. Wer schneller klickt, als die Bilder laden, bekommt trotzdem den richtigen Zustand: Ein Zähler sorgt dafür, dass nur der letzte Klick zählt.
- **Weicher Übergang:** Jedes neue Bild startet grau und bekommt in 0,9 Sekunden seine Farbe bzw. Tönung (`@keyframes farbe-rein` mit `filter: grayscale(1)`). Bei „Bewegung reduzieren“ wechselt es sofort.
- **Nichts gespeichert:** Kein `localStorage`, kein Cookie. Neu laden oder eine andere Seite öffnen zeigt wieder die Farbfotos.
- Der Footer kommt aus `layout.js`, der Knopf ist also auf allen 8 Seiten. `main.js` hört auf Klicks im ganzen Dokument (`closest(".farbpunkt-knopf")`), so ist egal, wann der Footer gebaut wird.
- **Gut zu wissen:** Die sechs Referenten-Portraits sind schon im Original (aus dem mebis-Kurs) schwarz-weiß. Sie sind deshalb auch normal grau und bekommen beim Klick nur die Kakao-Sahne-Tönung. Farbig sind die sechs Event-Fotos.
---

*(Hier weitere Punkte ergänzen, sobald wir etwas Spannendes lösen.)*
