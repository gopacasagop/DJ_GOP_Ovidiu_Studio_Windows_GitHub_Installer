# DJ GOP Ovidiu Studio Profesional — Windows Installer (GitHub Actions)

Proiect complet pregătit pentru generarea automată a kit-ului de instalare Windows (`.exe`) pe GitHub Actions.

## Ce include
- **Playerul reparat** (`src/DJ_GOP_Ovidiu_Studio_Profesional.html`) cu toate corecturile aplicate (Auto-Mix, 5.1 Surround, Pad-uri, Fade-In/Out, Sleep Timer, REC, Video, Auto-Titlu fără spam pe `now_playing.txt`).
- **Iconiță personalizată Radio Haimana** (`build/icon.ico` + `build/icon.png`) aplicată pe:
  - kit-ul de instalare și dezinstalare (`.exe` NSIS),
  - scurtătura de pe Desktop și din Start Menu,
  - fereastra aplicației și bara de jos (Taskbar Windows).
- **Scriere atomică `now_playing.txt`** în `AppData\Roaming\dj-gop-ovidiu-studio-profesional\now_playing.txt` (compatibilă cu BUTT și Haimana Radio Chat).

## Cum generezi `.exe` pe GitHub
1. Dezarhivează acest ZIP și încarcă toate fișierele în repository-ul tău GitHub (inclusiv folderul `.github`).
2. Intră în tab-ul **Actions** din GitHub.
3. Rulează workflow-ul **Build Windows Installer (.exe)** (pornește automat la push pe `main`/`master` sau manual din **Run workflow**).
4. După ~2–3 minute, descarcă arhiva **DJ_GOP_Ovidiu_Studio_Windows_Installer** din secțiunea **Artifacts**.
