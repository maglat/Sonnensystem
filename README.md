# 🌌 Das Sonnensystem – Interaktive kosmische Reise

**Live:** https://maglat.github.io/Sonnensystem/

Ein interaktives 3D-Sonnensystem mit echten Planetenpositionen, Live-Daten aus dem All, ausführlichen Infos zu jedem Himmelskörper und ein paar Easter Eggs.

## ✨ Features

- **Moderne 3D-Grafik:** Three.js r169 mit Bloom-Postprocessing, Milchstraßen-Panorama, Sternenfeld, Sonnenstrahlen, flimmernder Korona-Aurora, Solarwind-Partikeln, Polarlichtern auf der Erde und Atmosphären-Shader.
- **Echte Texturen:** Alle Planeten mit hochauflösenden Oberflächenkarten (Solar System Scope, CC BY 4.0), Erde mit Tag-/Nachtseite, Wolken und Atmosphäre, Saturn mit Ringsystem.
- **Astronomisch korrekte Positionen:** Merkur bis Pluto werden für jedes Datum aus den JPL-Kepler-Elementen berechnet – standardmäßig steht das System dort, wo es heute wirklich steht.
- **Zeitmaschine:** Von Echtzeit bis 1 Jahr pro Sekunde, Pause, Datumsauswahl und „Heute“-Button.
- **Monde:** Mond, Phobos/Deimos, die vier Galileischen Monde, Titan/Enceladus/Rhea, Titania/Oberon, Triton und Charon – alle anklickbar mit eigener Infokarte.
- **Asteroidengürtel & Kuipergürtel:** Tausende Partikel, plus Ceres als Zwergplanet mit eigener Infokarte.
- **Reiche Infokarten:** Steckbrief, Atmosphäre, Monde, Missionen und „Wusstest du?“-Fakten zu Sonne, allen Planeten, Pluto, Ceres und jedem Mond.
- **Schlanke Oberfläche:** Nur Logo, Datum, Live-Chip und Menü oben; Himmelskörperliste, Zeitmaschine, Live-Daten und Werkzeuge öffnen als kompakte Popovers.
- **Geführte Tour:** 🚀-Button für eine Reise von der Sonne bis Pluto.
- **Live-Daten:**
  - 🛰 **ISS:** aktuelle Position, Höhe und Geschwindigkeit (`wheretheiss.at`, alle 5 Sekunden).
  - ☀️ **Sonnenaktivität:** planetarer Kp-Index live vom NOAA Space Weather Prediction Center.
  - 🌙 **Mondphase:** aus dem synodischen Monat berechnet.
  - 📍 **Entfernung & Bahngeschwindigkeit:** live aus der Kepler-Bahn berechnet.

## 🎮 Steuerung

| Aktion | Wirkung |
|---|---|
| Ziehen / Scrollen | Drehen / Zoomen |
| Klick auf Planet oder Label | Hinfliegen + Infokarte |
| Sidebar links | Schnellreise zu jedem Himmelskörper |
| Leertaste | Pause / Weiter |
| `R` | Zurück zur Übersicht |
| `T` | Tour starten |
| `Esc` | Infokarte / Modal schließen |

## 🥚 Easter Eggs

- 🎅 **Weihnachtsmann:** Am 24.–26. Dezember kreist er mit Schlitten, Rentieren und Funkelspur um die Erde – auch per Zeitmaschine oder mit `?xmas=1`. Im Dezember gibt es dafür einen 🎅-Button.
- ☀️ **Sonnensturm:** Die Sonne fünfmal anklicken.
- 🚀 **Hyperraum:** Konami-Code `↑ ↑ ↓ ↓ ← → ← → B A`.
- 🛸 **UFO:** Fliegt gelegentlich zufällig vorbei.

## 🛠️ Technik

- Three.js r169 (lokal gebundelt unter `vendor/`), Vanilla JS ES-Module, keine Build-Tools.
- Texturen unter `textures/` (Solar System Scope, CC BY 4.0).
- Daten: NASA/JPL Planetary Fact Sheet, JPL approximate Keplerian elements (1800–2050).
- Läuft komplett statisch auf GitHub Pages.

## 📝 Lizenz

Open Source – frei verwendbar. Texturen: [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0).

---

Gemacht mit ❤️ für das Universum 🌠✨
