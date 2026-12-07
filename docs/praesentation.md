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

*(Hier weitere Punkte ergänzen, sobald wir etwas Spannendes lösen.)*
