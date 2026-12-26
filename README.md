<p align="center">
  <img src="src/resources/assets/images/IDI_PIKAICON-1_gap_filled_192.png" width="96" alt="Pikachu Volleyball icon">
</p>

<h1 align="center">Pikachu Volleyball - Android &amp; Linux Edition</h1>

<p align="center">
  <strong>One more match?</strong><br>
  Play solo on Android, share a keyboard on Linux or start a rally in your browser.
</p>

<p align="center">
  <a href="#linux-appimage"><img alt="Linux AppImage" src="https://img.shields.io/badge/Linux-AppImage-F7C948?style=for-the-badge&logo=linux&logoColor=111827"></a>
  <a href="#android-apk"><img alt="Android APK" src="https://img.shields.io/badge/Android-APK-24734B?style=for-the-badge&logo=android&logoColor=white"></a>
  <img alt="Source version 1.0.0" src="https://img.shields.io/badge/Version-1.0.0-E63946?style=for-the-badge">
  <img alt="Six languages" src="https://img.shields.io/badge/Languages-6-4EA8DE?style=for-the-badge">
</p>

<p align="center">
  <a href="#download"><strong>Download</strong></a> ·
  <a href="#controls">How to play</a> ·
  <a href="#web">Web</a> ·
  <a href="#story">Our story</a> ·
  <a href="#credits">Credits</a> ·
  <a href="#development">Build</a>
</p>

<p align="center">
  <a href="docs/screenshots/native-gameplay.png"><img src="docs/screenshots/native-gameplay.png" width="48%" alt="A rally on the beach"></a>
  <a href="docs/screenshots/native-menu.png"><img src="docs/screenshots/native-menu.png" width="48%" alt="The pause menu at sunset"></a>
  <br><sub>Linux gameplay and pause menu from 3.0.2 · <a href="docs/screenshots/README.md">Gallery and capture details</a></sub>
</p>

## Download

**[Browse releases](https://github.com/santirodriguez/Pikachu-Volleyball-Android-Linux/releases)** · [What’s new in 1.0.0](docs/releases/v1.0.0.md)

Choose a file under **Assets** in the release you want. The source archives are for developers.
If a file is missing, that build hasn’t been published for that release.

| Platform | What you need | How to play |
| :--- | :--- | :--- |
| [Android](#android-apk) | Android 8.0+ on arm64-v8a or x86_64 | Solo, Gold or free practice · Touch, keyboard or gamepad |
| [Linux](#linux-appimage) | x86_64 AppImage | Solo or two players · One keyboard |
| [Web](#web) | A modern browser and a keyboard | Solo or two players · Offline after caching |

**Read the quick guide in your language**

[English](docs/releases/v1.0.0.md#english) · [Español](docs/releases/v1.0.0.md#español) · [Català](docs/releases/v1.0.0.md#català) · [한국어](docs/releases/v1.0.0.md#한국어) · [日本語](docs/releases/v1.0.0.md#日本語) · [中文](docs/releases/v1.0.0.md#中文)

### Android APK

1. Download the signed `.apk` and its matching `.apk.sha256` file.
2. Verify the checksum, then open the APK on your device and follow the installer.
3. Tap **Play**. You’re on the right. First to 15 wins by default.

The game works offline. A preview can stay installed alongside the release.
Each installation keeps its own settings.

### Linux AppImage

Download the x86_64 AppImage and `SHA256SUMS.txt` from the **same release**.
In your file manager, allow the file to run as a program and open it.
To verify and launch the 1.0.0 release from a terminal, run these commands in the download folder.

```sh
sha256sum -c SHA256SUMS.txt &&
chmod +x Pikachu-Volleyball-1.0.0-x86_64.AppImage &&
./Pikachu-Volleyball-1.0.0-x86_64.AppImage
```

Keep the original filename for the checksum check. Earlier Linux builds through
3.0.2 and their checksums live in the [previous release archive](https://github.com/santirodriguez/Pikachu-Volleyball/releases).

## Controls

### Android

**Try your first spike.** During **Ready**, hold the pad diagonally upward.
In layout A you’ll jump toward the ball as soon as the rally starts. Tap ⚡ in the air.
In layout B, steer with the pad and hold **Jump** separately.

| To… | Try this |
| :--- | :--- |
| Change direction | Start near the center and roll your thumb toward an arrow, or tap the arrow directly. |
| Cancel before the serve | Lift your thumb. Only held directions and jumps carry over. A tap on ⚡ won’t queue a hit. |
| Tune the pad | Press Back to pause. Open **Touch controls** for side, size, opacity and sensitivity. |
| Practice | Choose **Free practice** for rallies without a score. |
| Score double | In **Options**, choose **Gold** and land the ball on the moving gold strip. |

### Linux and Web

Press **Enter** during the intro to play solo on the right. For two players,
hold **↓** and press **Enter**. To play solo on the left, wait for the menu and choose the solo match with **Z**.

| Action | Player 1 | Player 2 |
|---|---|---|
| Move left / right | `D` / `G` | `←` / `→` |
| Jump | `R` | `↑` |
| Move down | `V` | `↓` |
| Down-right shortcut | `F` | — |
| Power Hit | `Z` or `Left Shift` | `Enter` or `Right Control` |
| Pause menu | `P` or `Esc` | `P` or `Esc` |
| Practice ball reset | `B` | `B` |

**Spike** with Power Hit in the air. **Dive** with Power Hit and a horizontal direction on the ground.

<details>
<summary><strong>Remapping, shortcuts and pause controls</strong></summary>

Change either player’s keys in **Controls**. The menu flags conflicts and lets you restore defaults.
The keypad Enter key also works for Player 2 unless you assign it elsewhere
or replace Enter. You can restore either player's defaults in Controls.
Press P or Esc to pause and resume. Esc also backs out of a submenu or cancels
a dialog. In menus, Shift+Tab moves backward and Enter confirms. Left Shift
remains a Power Hit key during play. Music pauses with the match and picks up where it stopped.

On Linux, changing the language keeps the score and position. English is the
default on first launch. In About, you can open a link in your browser or copy
its address.

</details>

## Web

Run the [development server](#development) or serve the contents of `dist/` after a production build.
Open `/en/`, `/es-ar/`, `/ca/`, `/ko/`, `/ja/` or `/zh/`.
On HTTPS or localhost, supported browsers can install the game and cache all six languages.
Let the first online load finish before going offline.

## Story

When I was a kid, Pikachu Volleyball was one of my first ways into the world of Pokémon.
All these years later, I still finish a match and want to play one more.

**Why 1.0.0 after 3.0.2?** This is the first version of the independent
**Android & Linux Edition**. It carries forward the previous Linux and web release, 3.0.2,
and the Android work developed under the name 3.1.0. The older tags stay in the history
so you can trace the code back to its authors.

## Credits

[Project history](CREDITS.md) · [License scope](LICENSE.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

**Pikachu Volleyball (1997)** was created by SACHI SOFT / SAWAYAKAN Programmers and Satoshi Takenouchi. Thank you for making the wonderfully simple classic that started everything.

The browser foundation comes from [Kyutae Lee’s JavaScript reverse-engineering reimplementation](https://github.com/gorisanson/pikachu-volleyball). This edition would not exist without that careful work.

The Linux and Android editions, integrated interface, controls and localization are maintained by [Santiago Rodríguez](https://santiagorodriguez.com).

## Development

[Android build guide](android/probe/README.md) · [Linux toolchain](.github/workflows/release-candidate-readiness.yml) · [Release checklist](docs/edition-release.md) · [Documentation index](docs/README.md)

Use Node.js 22.12.0 and npm at the repository root. For a quick browser session, run

```sh
npm ci
npm run start
```

| Command | Result |
| :--- | :--- |
| `npm run build:web` | Production site in `dist/`, including offline notices and bundle licenses |
| `npm run quality:check` | Lint, unit tests, web build and precache checks. Chrome adds offline launch and update checks. |
| `npm run build:desktop:linux` | Native SDL3 + QuickJS AppImage with the Linux build toolchain |

The Linux app can import preferences from the 2.1 Electron edition. Gameplay runs in the native host.

---

<p align="center">
  Unofficial fan project. Not affiliated with or endorsed by the Pokémon rights holders.
</p>
