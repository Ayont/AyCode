<p align="center"><a href="https://aycode.ai/de/"><img src=".github/readme/astral/horizon.jpg" width="100%" alt="AyCode – ein Lichtpunkt an einem blauen Horizont"></a></p>

<p align="center"><a href="README.md">English</a> &nbsp;·&nbsp; <b>Deutsch</b></p>

<h1 align="center">Ein Arbeitsbereich für deine Coding-Agenten</h1>

<p align="center">Lass Claude Code einen Fehler aufspüren und Codex die Änderung prüfen. In AyCode siehst du beide Aufgaben in einem Fenster und nutzt deine bestehenden Anbieterkonten.</p>

<p align="center"><a href="https://aycode.ai/de/download/"><strong>AyCode herunterladen ↗</strong></a> &nbsp;·&nbsp; <a href="https://aycode.ai/de/docs/">Dokumentation</a> &nbsp;·&nbsp; <a href="https://github.com/Ayont/AyCode/releases/latest">Aktuelle Version</a> &nbsp;·&nbsp; <a href="https://github.com/Ayont/AyCode/discussions">Diskussionen</a></p>

<a href="https://aycode.ai/de/funktionen/"><picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/astral/workspace-de-dark.webp">
  <img src=".github/readme/astral/workspace-de-light.webp" width="100%" alt="AyCode auf dem Desktop mit den Aylingen links und der Auswahl von Projekt, Branch und Modell im neuen Chat">
</picture></a>

<p align="center"><sub>Du nutzt AyCode? Mit einem Klick auf <strong>★ Star</strong> oben auf dieser Seite hilfst du anderen, das Projekt zu entdecken.</sub></p>

## Vom Fehlerbericht zur geprüften Änderung

1. **Projekt öffnen.** Wähle einen Ordner oder ein Git-Repository, aktiviere den Coding-Modus und verbinde [einen Anbieter](https://aycode.ai/de/docs/providers/). Claude Code, Codex, Gemini CLI, Grok und OpenCode können parallel arbeiten.
2. **Aufgaben verteilen.** Ein *Ayling* ist ein Agent mit eigenem Namen und festen Anweisungen. Lass Volt den Fehler in einem eigenen Worktree nachstellen, während Koral die vorhandenen Tests prüft.
3. **Änderungen prüfen.** Lies den Diff, gib Befehle frei und lass die Tests laufen. Über einen Link oder QR-Code kannst du jemanden in den Chat einladen. Beim Beitritt legst du die Rolle fest.

Für den ersten Chat in einem unbekannten Projekt kannst du diese Aufgabe ausprobieren.

> Verfolge eine Nutzeraktion von der Oberfläche bis zu dem Code, der sie verarbeitet. Zeig mir die beteiligten Dateien, den passenden Test und einen Grenzfall, den wir prüfen sollten. Lass die Dateien unverändert.

<p align="center">
  <a href="https://aycode.ai/de/funktionen/parallel-agents/"><img width="32%" src=".github/readme/astral/parallel-agents-de.jpg" alt="Parallele Agenten"></a>
  <a href="https://aycode.ai/de/funktionen/second-brain/"><img width="32%" src=".github/readme/astral/second-brain-de.jpg" alt="Zweites Gehirn"></a>
  <a href="https://aycode.ai/de/funktionen/phone-and-watch/"><img width="32%" src=".github/readme/astral/phone-and-watch-de.jpg" alt="Handy und Uhr"></a>
</p>

## Was du im Chat zur Hand hast

- **[Projektwissen](https://aycode.ai/de/docs/brain/)** – Verbinde deinen Obsidian-Vault und nimm eine frühere Entscheidung oder eine Besprechungsnotiz in den nächsten Chat mit.
- **[Canvas](https://aycode.ai/de/docs/canvas/)** – Öffne Dokumente und Vorschauen direkt neben dem Gespräch. Mit verbundenem HyperFrames Desktop kannst du Videoänderungen an Framey schicken.
- **[Teamsitzungen](https://aycode.ai/de/funktionen/team-sessions/)** – Hol jemanden ins Gespräch. Aus einer Nachricht kannst du eine Aufgabe entwerfen und sie vor dem Anlegen prüfen.
- **[Unterwegs](https://aycode.ai/de/docs/phone/)** – Kopple deinen Rechner, um eine laufende Aufgabe zu verfolgen oder eine Freigabe vom Handy oder der Uhr aus zu erteilen.

## Installation

| Plattform | Download und Installation |
| --- | --- |
| macOS · Apple Silicon | [DMG](https://aycode.ai/de/download/#dl-mac) öffnen und AyCode in den Ordner „Programme“ ziehen. |
| Windows 10 / 11 · x64 | [Installer oder portables ZIP](https://aycode.ai/de/download/#dl-windows) · Der Installer hat noch kein Windows-Signaturzertifikat. SmartScreen kann warnen und Smart App Control den Start blockieren. |
| Linux · x86-64 · Beta | [AppImage oder Debian-Paket](https://aycode.ai/de/download/#dl-linux) · Das AppImage ausführbar machen oder das DEB installieren. |
| iPhone und Apple Watch | [TestFlight](https://testflight.apple.com/join/b5zYjCHJ) · Der gekoppelte Rechner muss erreichbar sein. |
| Android | [Android-Version](https://github.com/Ayont/AyCode/releases/tag/v9.2.1) · Die APK erscheint getrennt von den Desktop-Updates. |

[Installationsanleitung](https://aycode.ai/de/docs/install/) · [Alle Versionen](https://github.com/Ayont/AyCode/releases) · [Neu in 9.2.4](https://github.com/Ayont/AyCode/releases/tag/v9.2.4)

## Konten, Datenschutz und Updates

**Was kostet AyCode?** Du kannst die Desktop-App kostenlos nutzen. Für die Modellnutzung gelten die Konditionen deines Anbieters und deines Abos oder API-Schlüssels. Optionale Dienste findest du in der [Preisübersicht](https://aycode.ai/de/preise/).

**Wohin geht mein Code?** Die Werkzeuge laufen in der gewählten Umgebung. Ein externes Modell erhält deine Anfrage und den Code oder die Notizen, die du mitsendest. Prüfe Anbieter und Berechtigungen für jeden Chat. [Datenschutz](https://aycode.ai/de/datenschutz/)

**Was finde ich in diesem Repository?** Hier veröffentlichen wir Installationsdateien, Versionshinweise und Updates. Der Quellcode der App ist privat. Der Desktop-Updater prüft die Signatur von `SHA256SUMS` und vergleicht die heruntergeladene Datei mit der angegebenen Prüfsumme.

<p align="center"><a href="https://github.com/Ayont/AyCode/issues/new/choose">Fehler melden</a> &nbsp;·&nbsp; <a href="SECURITY.md">Sicherheitskontakt</a> &nbsp;·&nbsp; <a href="https://aycode.ai/de/teams/">Für Teams</a> &nbsp;·&nbsp; <a href="https://aycode.ai/de/impressum/">Impressum</a></p>
