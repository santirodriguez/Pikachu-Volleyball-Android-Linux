# Pikachu Volleyball - Android & Linux Edition

[🎮 Player guide](play.md) · [1.0.0 in six languages](releases/v1.0.0.md) · [Screenshot gallery](screenshots/README.md)

## 🛠️ Build and test

| I want to… | Read |
| :--- | :--- |
| Install the game or learn the controls | [Downloads](play.md) · [First match](../README.md#controls) |
| Build a preview or verify an APK | [Android guide](../android/probe/README.md) |
| Check a Linux candidate | [Automated checks](v3-release-readiness.md) · [Desktop walkthrough](v3-manual-qa.md) |
| Prepare a release | [Edition checklist](edition-release.md) |
| Understand the shared game engine | [Portability](portability.md) · [Shared core](v3-shared-core.md) |
| Change the menus or controls | [Presentation](game-presentation-extension-guide.md) · [Key bindings](control-binding-extension-guide.md) |
| Trace assets and permissions | [Credits](../CREDITS.md) · [License scope](../LICENSE.md) · [Resource history](resource-provenance.md) · [Third-party notices](../THIRD_PARTY_NOTICES.md) |

## Web

[Play in your browser](https://santirodriguez.github.io/Pikachu-Volleyball-Android-Linux/) · [Keyboard controls](play.md#keyboard) · [Pages deployment](web.md)

**Play locally** · With Node.js 22.12.0 and npm installed, open a terminal in the repository root.

```sh
npm ci
npm run start -- --host 127.0.0.1 --port 8080
```

Open `http://127.0.0.1:8080/`. The game starts in English.
To start in another language, append its path. Press **Ctrl+C** in the terminal to stop the server.

<img src="flags/en.svg" width="18" alt=""> `/en/` · <img src="flags/es-ar.svg" width="18" alt=""> `/es-ar/` · <img src="flags/ca.svg" width="18" alt=""> `/ca/` · <img src="flags/ko.svg" width="18" alt=""> `/ko/` · <img src="flags/ja.svg" width="18" alt=""> `/ja/` · <img src="flags/zh.svg" width="18" alt=""> `/zh/`

<details>
<summary>Test offline play locally</summary>

Stop the development server. With Python 3 installed, run these commands from the same directory.

```sh
npm run build:web
python3 -m http.server 8081 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8081/` in a fresh browser profile. Wait for the first load to finish, reload once, then stop the server and reload again. The cached game should still open. Use HTTPS for a public installation.

</details>

## Commands

| Command | Result |
| :--- | :--- |
| `npm run build:web` | Production site in `dist/`, including offline notices and bundle licenses |
| `npm run quality:check` | Lint, unit tests, web build and precache checks. Chrome adds offline launch and update checks. |
| `npm run build:desktop:linux` | Native SDL3 + QuickJS AppImage with the Linux build toolchain |

The Linux app can import preferences from the 2.1 Electron edition. Gameplay runs in the native host.

[Linux toolchain](../.github/workflows/release-candidate-readiness.yml) · [Android setup](../android/probe/README.md#prepare-the-build)

## Archive

[Project history](../CREDITS.md) · [Historical source tags](https://github.com/santirodriguez/Pikachu-Volleyball-Android-Linux/tags)

<details>
<summary><strong>Earlier releases and engineering records</strong></summary>

These records describe the project at the time they were written.
Use the [edition checklist](edition-release.md) for current builds.

- **Linux and web releases** · [3.0.2](releases/v3.0.2.md) · [3.0.1](releases/v3.0.1.md) · [3.0.0](releases/v3.0.0.md) · [2.1.0](releases/v2.1.0.md) · [2.0.0](releases/v2.0.0.md)
- **Native transition** · [Restart plan](v3-restart-plan.md) · [Feasibility](v3-native-feasibility.md) · [Parity](v3-native-parity.md)
- **Earlier desktop builds** · [Architecture](2.0-architecture-notes.md) · [Preservation matrix](2.0-preservation-matrix.md) · [2.1 baseline](v2.1-preservation-baseline.md)

</details>
