# Third-party notices

Use the notices shipped with the specific build you distribute. The
[resource inventory](docs/resource-provenance.md) tracks the game content
separately from the software dependencies below.

| Build | Included material | Where to find the terms |
| --- | --- | --- |
| Android APK | SDL3 and QuickJS | `assets/SDL.txt` and `assets/QuickJS.txt` inside the APK |
| Linux AppImage | SDL3, SDL_ttf, QuickJS, Inter, GNU Unifont, AccessKit, LevelDB and bundled runtime libraries | `usr/share/licenses/pikachu-volleyball-native/` inside the AppImage, including the runtime copyright files |
| Web and PWA | PixiJS, Workbox, other bundled packages and Microsoft runtime helpers | `third-party-notices.txt` linked from each update history, plus the generated bundle license files |

The [Android verifier](android/probe/verify.sh) checks packaged files.
The [Linux builder](scripts/build-native-appimage.sh) collects license
texts and runtime notices. The [Web generator](scripts/web-notices.cjs)
reads installed license files and includes [Apache 2.0](docs/licenses/Apache-2.0.txt)
for Microsoft helpers. Keep these notices when copying a build.

For authorship of the game and its ports, see [Credits](CREDITS.md).
The limited [MIT grant](LICENSE.md) does not relicense dependencies.
