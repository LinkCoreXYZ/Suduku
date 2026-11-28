# 🧩 Sudoku Master PWA

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![PWA Ready](https://img.shields.io/badge/PWA-Ready-blue?logo=pwa)
![License](https://img.shields.io/badge/license-MIT-purple)
![Platform](https://img.shields.io/badge/platform-Android%20%7C%20iOS%20%7C%20Windows%20%7C%20macOS-informational)
![Offline](https://img.shields.io/badge/offline-100%25-success)

> A slick, responsive, native-feeling Sudoku game built with vanilla HTML5, CSS3, and JavaScript. Designed specifically for cross-platform offline play on Android, iOS, and desktop browsers.

---

## ✨ Features

- 📱 **Native Arcade UI:** Dynamic layout designed to look like a dedicated mobile app on both Android/iOS touchscreens and desktop windows.
- 🎨 **4 Custom Themes:** Switch seamlessly between **Cyber** (Default), **Neon**, **Forest**, and **Light** modes.
- ⚡ **PWA Support:** Installable directly to your home screen or desktop with full offline capability using Service Workers.
- 🎮 **Main Menu & Screen Transitions:** Native game flow with main menu, difficulty selection, in-game stats, and modal overlays.
- 📝 **Pencil Notes System:** Easily toggle candidate notes inside grid cells.
- 🧩 **Smart Gameplay Tools:** Unlimited Undo, Cell Eraser, Auto-Mistake Validation (3-mistakes rule), and Helpful Hints.
- ⌨️ **Cross-Platform Inputs:** Native keyboard controls (`1-9`, `Backspace`, `Delete`) alongside a sleek touch keypad.

---

## 🚀 How to Play

1. Clone or download the repository.
2. Open `index.html` in any web browser.
3. Select your desired **Difficulty** and **Theme** from the main menu.
4. Tap **Play Game** to start solving!

### Keyboard Shortcuts (Desktop)
| Key | Action |
| --- | --- |
| `1` – `9` | Input Number |
| `Backspace` / `Delete` | Erase Cell Value |

---

## 🛠️ Project Structure

```text
sudoku-master/
├── index.html       # Game shell and template layouts
├── app.js           # Sudoku solver, board generator, and game engine logic
├── sw.js            # Service worker for offline caching
├── manifest.json    # Progressive Web App configuration manifest
├── icon-192.png     # PWA app icon (192x192)
└── icon-512.png     # PWA app icon (512x512)
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
