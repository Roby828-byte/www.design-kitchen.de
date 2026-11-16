# Git und GitHub – so funktioniert unsere Zusammenarbeit

Für Team 2: Anna, Eva und Robin.

---

## 1. Was ist Git?

**Git ist ein Programm auf deinem Rechner, das Spielstände von einem Ordner speichert.**

Stell dir vor, du spielst ein Videospiel. Ab und zu speicherst du. Wenn später etwas schiefgeht, lädst du einfach den alten Spielstand. Genau das macht Git mit unserem Website-Ordner.

- So ein Spielstand heißt bei Git **Commit**.
- Jeder Commit merkt sich: **was** sich geändert hat (Zeile für Zeile), **wer** es geändert hat, **wann** und **warum** (die Nachricht, die du dazuschreibst).
- Alle Commits zusammen sind die **Historie** (History). Man kann jederzeit zu einem alten Stand zurück.

Ohne Git schicken sich Teams Dateien wie `index_final_v3_NEU_eva.html` hin und her. Mit Git gibt es nur **eine** `index.html`, und Git weiß, wer was daran gemacht hat.

## 2. Was ist GitHub?

**GitHub ist eine Website, auf der eine Kopie unseres Ordners mit allen Spielständen liegt.**

Git läuft auf jedem eigenen Rechner. GitHub ist der **gemeinsame Treffpunkt** in der Cloud:

```
   Annas Rechner          GitHub (Cloud)           Evas Rechner
   ┌──────────┐          ┌──────────────┐          ┌──────────┐
   │  Ordner  │ ─ Push → │  Repository  │ ← Push ─ │  Ordner  │
   │  + Git   │ ← Pull ─ │  (Repo)      │ ─ Pull → │  + Git   │
   └──────────┘          └──────────────┘          └──────────┘
                                ↑ ↓
                          Robins Rechner
```

- **Repository (Repo):** der Projektordner mit allen Spielständen. Unseres heißt `www.design-kitchen.de` und ist privat, nur wir drei sehen es.
- Jeder hat eine **eigene, vollständige Kopie** auf seinem Rechner. Man kann also auch offline arbeiten.

## 3. Die wichtigsten Wörter

| Wort | Bedeutung | Vergleich |
|---|---|---|
| **Repository / Repo** | Der Projektordner mit Historie | Der Spielordner |
| **Clone** | Repo zum ersten Mal von GitHub auf den eigenen Rechner holen | Spiel installieren |
| **Commit** | Einen Spielstand auf dem **eigenen** Rechner speichern | Speichern |
| **Push** | Eigene Commits zu GitHub **hochladen** | Spielstand in die Cloud |
| **Pull** | Commits der anderen von GitHub **herunterladen** | Cloud-Spielstand laden |
| **Sync** | In VS Code: erst Pull, dann Push, in einem Klick | Synchronisieren |
| **Stage (+)** | Auswählen, welche Änderungen in den nächsten Commit kommen | In den Einkaufswagen legen |
| **Merge-Konflikt** | Zwei Leute haben **dieselbe Zeile** verschieden geändert | Zwei Spielstände widersprechen sich |
| **main** | Der Hauptzweig, auf dem wir alle arbeiten | Die Hauptgeschichte |

**Ganz wichtig:** Ein **Commit allein lädt nichts hoch!** Er speichert nur bei dir. Erst **Push** bzw. **Sync** bringt ihn zu GitHub.

## 4. Was passiert beim Sync genau?

Wenn du in VS Code auf **Sync Changes** klickst, macht Git zwei Dinge nacheinander:

1. **Pull:** Git fragt GitHub: „Gibt es neue Commits von Anna oder Eva?“ Wenn ja, werden sie geholt und mit deinem Stand zusammengeführt. Haben sie andere Dateien oder andere Stellen geändert als du, passiert das **automatisch**.
2. **Push:** Deine eigenen Commits werden zu GitHub hochgeladen.

Danach sind dein Rechner und GitHub auf demselben Stand. Anna und Eva bekommen deine Änderungen bei **ihrem** nächsten Sync.

Unten links in der blauen Leiste von VS Code siehst du z. B. `↓2 ↑1`:
- `↓2` = 2 Commits der anderen warten auf dich (Pull)
- `↑1` = 1 Commit von dir ist noch nicht hochgeladen (Push)

## 5. Der Ablauf jeden Tag (in VS Code)

**Die goldene Regel: Erst holen, dann arbeiten, dann hochladen.**

### Schritt 1: Holen
- Links auf das Symbol **Quellcodeverwaltung** (Source Control, das Symbol mit den Verzweigungen) klicken.
- Auf **Sync Changes** klicken oder auf die Kreispfeile unten links.
- Jetzt hast du den neuesten Stand vom Team.

### Schritt 2: Arbeiten
- Rechts unten auf **Go Live** klicken, die Seite öffnet sich im Browser.
- Code ändern, mit **Cmd+S** (Windows: Strg+S) speichern. Die Seite lädt von allein neu.
- In der Quellcodeverwaltung erscheinen deine geänderten Dateien mit Buchstaben:
  - **M** = Modified, geändert
  - **U** = Untracked, neue Datei, die Git noch nicht kennt
  - **D** = Deleted, gelöscht
- Auf eine Datei klicken zeigt links rot, was vorher war, und rechts grün, was jetzt ist.

### Schritt 3: Commit (Spielstand speichern)
- Oben ins Feld **Message** kurz schreiben, **was** du gemacht hast:
  - gut: `Programm-Liste gestylt`, `Bilder für Speaker eingefügt`
  - schlecht: `asdf`, `update`, `änderungen`
- Auf **Commit** klicken. Fragt VS Code „There are no staged changes…“, klickst du auf **Yes** bzw. **Always**. Dann kommen alle Änderungen mit rein.

### Schritt 4: Hochladen
- Auf **Sync Changes** klicken. Fertig, jetzt ist es auf GitHub.

## 6. Was ihr beachten müsst

1. **Immer zuerst Sync, bevor ihr anfangt.** Wer auf einem alten Stand arbeitet, bekommt eher Konflikte.
2. **Oft und klein committen und syncen.** Lieber alle 30–60 Minuten als einmal am Abend. Je kleiner die Schritte, desto weniger Konflikte.
3. **Jeder arbeitet an seinem Abschnitt.** Die Tabelle „Wer macht was“ steht in der `README.md`. Zwei Leute in derselben Zeile ergeben einen Konflikt.
4. **Bilder und CSS mit hochladen.** Git lädt nur hoch, was im Repo-Ordner liegt und committet ist. Liegen Bilder woanders auf deinem Rechner, sehen die anderen nur kaputte Bilder.
5. **Dateinamen ohne Leerzeichen und Umlaute:** `schreiben-auf-ipad.png` statt `schreiben auf ipad.png`. Und Groß-/Kleinschreibung muss exakt stimmen. Auf dem Mac geht `Bild.png` vs. `bild.png` oft trotzdem, auf dem Server später nicht.
6. **Keine riesigen Dateien.** Bilder vorher verkleinern (Web-Größe, unter ca. 500 KB). Videos über 50 MB gehören nicht ins Repo.
7. **Nie den Ordner kopieren oder per Mail/USB schicken.** Immer über Sync. Sonst gibt es wieder mehrere Fassungen.
8. **Vor Abgabe:** Alle syncen, einer öffnet die Seite und prüft, ob alles da ist.

## 7. Merge-Konflikt – was tun?

Ein Konflikt entsteht, wenn du und jemand anderes **dieselbe Stelle** in einer Datei geändert habt. Git weiß dann nicht, welche Fassung richtig ist, und fragt dich.

So sieht es in der Datei aus:

```
<<<<<<< HEAD (Current Change – deine Fassung)
<h1>Ein Tag voller Ideen</h1>
=======
<h1>Zwei Tage voller Ideen</h1>
>>>>>>> (Incoming Change – Fassung aus GitHub)
```

VS Code zeigt darüber anklickbare Knöpfe:
- **Accept Current Change**: deine Fassung behalten
- **Accept Incoming Change**: die Fassung der anderen nehmen
- **Accept Both Changes**: beide behalten (danach von Hand aufräumen)

Danach: Datei speichern, **Commit**, **Sync**. Fertig.

**Keine Panik:** Bei einem Konflikt geht nichts verloren. Im Zweifel kurz in der Gruppe fragen: „Wer hat gerade am Programm gearbeitet?“

## 8. Hilfe, ich habe mich vertan

| Problem | Lösung |
|---|---|
| Datei kaputt gemacht, noch **nicht** committet | Quellcodeverwaltung → Rechtsklick auf die Datei → **Discard Changes** (setzt sie auf den letzten Commit zurück) |
| Falsche Commit-Nachricht, noch **nicht** gesynct | `…` oben in der Quellcodeverwaltung → *Commit* → **Undo Last Commit** |
| Sync meldet einen Fehler | Erst nochmal **Sync** klicken. Hilft das nicht: Fehlermeldung abfotografieren und im Team fragen |
| Etwas Altes wiederherstellen | Auf GitHub im Repo auf **Commits** klicken, da steht jeder Spielstand mit Änderungen |

## 9. Einrichtung (einmalig pro Person)

1. Einladung zum Repo annehmen (Mail von GitHub).
2. [VS Code](https://code.visualstudio.com/) und [Git](https://git-scm.com/downloads) installieren. Auf dem Mac reicht es, im Terminal `git --version` einzugeben, dann bietet der Mac die Installation an.
3. VS Code → **Quellcodeverwaltung** → **Clone Repository** → **Clone from GitHub** → bei GitHub anmelden → `www.design-kitchen.de` wählen → Speicherort aussuchen → **Open**.
4. Erweiterung **Live Server** installieren (VS Code schlägt sie unten rechts vor).
5. Einmal Name und Mail für die Commits einstellen. In VS Code **Terminal → New Terminal**:
   ```bash
   git config --global user.name "Vorname Nachname"
   git config --global user.email "eure-github-mail@beispiel.de"
   ```

## Kurzfassung zum Merken

> **Sync → Arbeiten → Speichern → Commit mit Nachricht → Sync**
> Klein und oft. Jeder in seinem Abschnitt. Bilder mit hochladen.
