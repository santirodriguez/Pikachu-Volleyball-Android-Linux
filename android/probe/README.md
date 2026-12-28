# Pikachu Volleyball · Android

<a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/santirodriguez/Pikachu-Volleyball-Android-Linux"><img src="https://raw.githubusercontent.com/ImranR98/Obtainium/6d104b8a485e03a9c6d9ef8b6986f55b5291cc2e/assets/graphics/badge_obtainium.png" width="220" alt="Get it on Obtainium"></a>

[Install the APK](../../docs/play.md#android) · [Touch controls](#touch-controls) · [Device check](#one-device-check) · [Release checklist](../../docs/edition-release.md)

**Android & Linux Edition 1.0.0** runs offline on Android 8.0 or later
on arm64-v8a and x86_64 devices. Open **Options** on the title screen to
check the version. The game and the separate input probe request no permissions.

## 🛠️ Choose a build

| Target | Gradle command | What you get |
| :--- | :--- | :--- |
| [Game preview](#preview) | `gradle -PtouchLab assembleDebug` | 1.0.0-preview · separate settings and application ID |
| [Game release](#release-build) | `gradle -PtouchLab assembleRelease` | 1.0.0 · versionCode 1 · unsigned |
| [Pulse Lab](#pulse-lab-input-probe) | `gradle assembleDebug` | Two-pad input diagnostic |

> **Building the game?** Keep `-PtouchLab` in the command. The output filename
> still starts with `RuntimeProbe` for all three targets.

[Game builds](#game-builds) · [GitHub Actions](#github-actions) · [Playing](#play-and-settings) · [Controllers](#external-controls)

## Prepare the build

Use Linux, Node.js 22.12.0, npm, JDK 17, Gradle 8.13, Python 3 and a C11
compiler. Set `ANDROID_HOME` to an SDK with platform 36, Build Tools 36.0.0,
NDK 28.2.13676358 and CMake 3.31.6. Start at the repository root.

```sh
npm ci
cd android/probe
bash prepare.sh
make -C .deps/quickjs qjs
export QJS="$PWD/.deps/quickjs/qjs"
```

Stay in `android/probe` for the commands below. The preparation script
checks the SDL and QuickJS archives and stages their license notices.

## Game builds

### Preview

```sh
bash touch/check.sh
gradle -PtouchLab assembleDebug
bash verify.sh build/outputs/apk/debug/RuntimeProbe-debug-unsigned.apk touch
```

For a previously built preview, run `bash prepare.sh` and
`node touch/bundle.cjs --desktop` from this directory after installing
the locked npm dependencies at the repository root. The verifier compares
the packaged scripts, opening, sprite sheet, sounds and license files
byte for byte against these references. It also checks the preview identity,
DEX header and uniqueness of ZIP entries. This does not verify the signer.

Sign only with a disposable test key and verify the signed APK with
the same touch argument and apksigner. Debug builds use the separate
`com.santiagorodriguez.pikachuvolleyball.preview` ID. Previews with different application
IDs can coexist. Updating an existing app requires a compatible
signing certificate.

### Release build

The release ID is `com.santiagorodriguez.pikachuvolleyball`. Gradle reads the version from the root `package.json`.

```sh
gradle -PtouchLab assembleRelease
bash verify.sh build/outputs/apk/release/RuntimeProbe-release-unsigned.apk release
```

Keep production signing separate. Never distribute a test-signed build
under the release ID. Verify the final certificate before delivery.

### GitHub Actions

Pull requests targeting main build and verify an unsigned APK after
the quality checks pass. This job has no signing step or artifact upload.

Run **Android candidate** as the repository owner on `main`. Use GitHub
Actions for all production signing. Check the full commit and the recipient
before starting. Workflow inputs and summaries are public.

| Mode | Result |
| --- | --- |
| `verify` (default) | Checks the build and reports the unsigned SHA-256 and whether all four signing settings are present. No upload. |
| `sign-encrypted` | Signs and verifies the APK. Uploads only encrypted bytes for one day. |
| `sign-and-upload-public-apk` | Uploads the signed APK and checksum for seven days. Requires separate public distribution approval. |

Start with `verify` and only the reviewed commit. Compare the unsigned
digest with an independent build of that revision. Both signing modes
require that commit and digest. Only the signing step receives the four
secret values. The certificate check pins the original signing identity.
No mode creates a tag or GitHub Release.

#### Encrypted delivery

The recipient generates a fresh transport key in a private directory outside
the repository. This key is unrelated to the Android signing certificate.

```sh
umask 077
openssl req -x509 -newkey rsa:3072 -nodes -days 2 -subj /CN=AndroidTransfer \
  -keyout transfer.key -outform DER -out transfer.der
openssl x509 -inform DER -in transfer.der -noout -fingerprint -sha256
base64 -w0 transfer.der
```

Use the single base64 line from the **public certificate** as `recipient_der`
only in encrypted mode. Never submit the private key, keystore or passwords
as inputs. Keep the key until the verified download is saved.

Extract the artifact into a new directory. Use OpenSSL 3 and the signed
APK SHA-256 from the trusted run summary. On a decryption error discard
the output, even if a file was created.

```sh
set -e
: "${SIGNED_SHA256:?Set SIGNED_SHA256 from the run summary}"
openssl cms -decrypt -binary -inform DER -in android.apk.cms \
  -inkey transfer.key -out candidate.apk
printf '%s  candidate.apk\n' "$SIGNED_SHA256" | sha256sum -c -
apksigner verify --verbose --print-certs candidate.apk
```

Confirm one signer with the fingerprint pinned in `sign-release.sh` before
installing. Keep the verified APK private until publication is approved.

### Touch checks

Rebuild the asset after cleaning or
changing JavaScript. The check runs the deterministic practice scenarios
and compares the bundled touch traces on Node and QuickJS.

## 🎮 From the title screen to the court

<details>
<summary><strong>How Android draws the court and handles the opening demo</strong></summary>

Gradle bundles the shared physics, GameCore and NativeRenderState for
the touch APK. The renderer uses the same atlas, anchors, sprite flips,
animation frames, score digits and fade commands as the native desktop
build. The desktop core and renderer generate opening.bin during the touch build.
It stores the opening mark and title draw commands against the existing
atlas, including the first fully expanded selection. Android presents them
at the shared default cadence and holds the final frame to avoid idle draws.
Tap to skip or use Back. Disabled system animations and touch exploration
bypass the opening and automatic demo. After nine idle seconds on the
title, two CPU players play a silent demo without touch controls. Tap,
press a key or use a gamepad button to leave. The demo runs once per title visit for up to 30 simulated seconds. Backgrounding, focus loss or
resizing the court also ends the demo. No score is carried over.

Tap the title artwork or Play to start a classic right-side solo match.
Free practice opens drills directly. Options opens the native mode and settings panel
with Gold, practice, audio, language, controls and diagnostics. Back from
this panel returns to the title. The native pause and rematch sheets keep
the sunset and switch to two columns on wide screens.
Music and sound effects come from the same eight audio files as Linux. The older robot model remains a host-side test fixture.

</details>

## Play and settings

- In solo modes you control the right player. The CPU serves first in Match and Gold. Jump and hit in the air for a power shot.
  First to 15 wins by default. The end animation runs before the rematch panel.
- Gold uses the shared court. A landing on the moving gold strip
  earns two points, capped at the winning score. Practice resets after a landing without scoring.
- Tap the mode row before starting. During a match this row ends the
  match and returns to the mode selector. Rematch resets the scores.
- Layout A jumps with the top of the directional pad. Layout B adds a
  separate Jump button with slide transfer to Hit. The circular pad
  highlights the active direction. The lightning button triggers Hit.
  **Touch controls → Pad on left / Pad on right** swaps the pad and action buttons.
  Your player stays on the right side of the court.
  The speaker setting toggles all game audio. Music loops during play
  at 20% gain. Stereo samples play at 35% gain with directional balance.
  Pause suspends playback and abandons focus. Resume continues the track.
  The diagnostic panel previews the actual power hit sample.
- Options → Game settings offers independent music and effects
  (stereo, mono or off), speed (20, 25 or 30 simulation steps per second),
  winning score (5, 10 or 15), sharp or smooth filtering and automatic demo.
  Speed, target and filtering apply to new matches. The master sound
  switch still overrides both audio preferences.
- Game settings, mode, layout, touch settings, mute and language are stored in private preferences.
  Process recreation opens the menu. Live scores are intentionally transient.
- Pause via the upper right control or Back. Back closes touch settings first, then exits from the pause menu.
  Focus loss, rotation and controller removal pause play and clear input.
  A cancelled touch clears the touch pad, action and queued jump without
  opening the menu or clearing keyboard input. During play, Android
  10+ receives gesture exclusion requests for the lower side edges.
  The OS can still reserve mandatory navigation gestures.

## Serve and touch checks

1. Start a match with layout A. Rest your thumb near the center during
   Ready, then slide diagonally up. The arrow should light up immediately.
   The player should jump and move on the first playable frame.
2. On the next serve, change direction before Ready disappears. Only the
   last held direction should take effect. Release early to stay still.
3. Hold Jump in layout B while steering with the other thumb. Check that
   tapping Power during Ready does not trigger a spike after the serve.
4. Pause or switch apps while holding a direction. On return, resume and
   check that the player stays still until you touch the pad again.

## One device check

In Practice, spend about 30 seconds on layout A. Pause, switch the jump
row to B and play for another 30 seconds. Pause and select Game settings → Test sound &
performance. The check is also available before starting. It leaves the
match paused and never changes the system volume.

- Opening the panel requests the power hit effect
  unless sound is disabled or media volume is zero. Use Play power hit
  to repeat and refresh the media level. A successful request means
  Android accepted playback. Only the listener can confirm audibility.
- Gamepads counts the SDL slots in use (zero to two). Check a controller
  only if one is available. With TalkBack, check the button labels,
  results and Back navigation.
- Each layout shows intervals longer than 60 ms divided by all sampled
  intervals between simulation starts. At 25 steps per second the target
  interval is 40 ms. A dash means no intervals were collected yet.
  Counts cover this running session across modes and exclude pauses
  and input resets. These are neither display FPS nor input latency.
- A screenshot of this panel and a note about sound and preferred
  layout are enough. All counters stay in memory. No report is sent.

## Practice

Five opening drops cycle across the right half. The turquoise marker
tracks the ball near the top of the court. Only human contacts count
toward the best streak. A power hit counts as one return and one power hit.
Pause for totals or select Repeat serve to reset the current drop and
clear movement without losing the session best or totals. Ending practice
and starting a new session clears the statistics. Nothing is uploaded.

A fresh jump press in the last two simulation steps before landing
can trigger one jump on landing. Holding the button never auto-repeats.
Pause, input cancellation and serve resets clear queued jumps.

## Touch controls

Open Touch controls from the start or pause menu. Switch the directional
pad between hands without reversing its directions. Choose standard or
large controls and 100% or 70% opacity. Large portrait layout B stacks
the two action buttons to leave room for both thumbs. Reset controls
restores the left pad, standard size, full opacity and balanced sensitivity. It preserves
the A/B layout, language, mode, sound and current score.

Start within the center hub (32% of the pad radius) to set the pivot
under your thumb. Drag or roll through all eight directions without
lifting. A tap outside the hub activates a direction immediately.
Dragging beyond the rim shifts the pivot within the hub. Lift to recenter.
The moving puck shows continuous travel while the arrows show game input.
Hold a direction during Ready to move on the first playable frame, even
on the opening serve. Hold up or an upward diagonal to jump, or hold Jump
in layout B. Change direction or release before play to adjust or cancel.
Power taps during Ready do not carry over. Pausing clears held touches.

Sensitivity cycles through Balanced, High and Low. Movement starts at
12%, 8.5% or 20% of the radius from the pivot respectively. Smaller
release thresholds prevent flicker during slides. Diagonal jumps retain
horizontal intent for one accepted frame even on short taps. Layout B
keeps jump on its separate button.

## Language and accessibility

Use the language row to cycle through the six options.

<p align="center">
  <a href="../../docs/releases/v1.0.0.md#english"><img src="../../docs/buttons/en.svg" width="124" alt="English"></a>
  <a href="../../docs/releases/v1.0.0.md#español"><img src="../../docs/buttons/es-ar.svg" width="124" alt="Español"></a>
  <a href="../../docs/releases/v1.0.0.md#català"><img src="../../docs/buttons/ca.svg" width="124" alt="Català"></a>
  <a href="../../docs/releases/v1.0.0.md#한국어"><img src="../../docs/buttons/ko.svg" width="124" alt="한국어"></a>
  <a href="../../docs/releases/v1.0.0.md#日本語"><img src="../../docs/buttons/ja.svg" width="124" alt="日本語"></a>
  <a href="../../docs/releases/v1.0.0.md#中文"><img src="../../docs/buttons/zh.svg" width="124" alt="中文"></a>
</p>

The first launch follows the device language when
supported, otherwise English. The Android menu uses native buttons,
system fonts, scrollable content, scalable text and a live heading.
The pause button exposes the score to accessibility services. Gameplay
on the SDL surface still requires visual tracking and manual timing.
A TalkBack user session is needed before claiming full accessibility.

## External controls

Android is single-player and offline. Touch, keyboard and connected
gamepads control the same right-side player. The mode selector cycles
through Match, Gold and Practice. An old local selection falls back to
Match. The silent CPU demonstration remains separate from these modes.

Use the D-pad or left stick, south for jump, west or east for hit and
Start to pause or resume. Stick activation and release thresholds are
separate for each device. The keyboard, each stick, each D-pad and
alternate hit buttons retain independent holds. Releasing one source
cannot cancel another source holding the same action. Directions select a menu row and a face
button activates it. Keyboard controls are arrows, Space to jump,
Z or Enter to hit, and P to pause or resume.

## Rendering and checks

SDL loads the PNG atlas and recreates it after renderer resets. Each
command uses ten floats for source and destination rectangles, opacity
and horizontal flip. The logical court is 432 by 304. Only
changed menu, score and preference state is sent to the Android panel.
No simulation ticks are scheduled while paused.

With a C11 compiler (CC or cc), run touch/check.sh to exercise overlapping
bindings, scoring, both serve sides, practice,
local input isolation, reset, short presses and bonus scoring. Node and
QuickJS compare bundled match traces. Physical QA still needs real
controller connect/disconnect, accessibility and audio output checks.

## Simulation benchmark

<details>
<summary><strong>Run the benchmark and interpret the results</strong></summary>

After running the touch checks, append the benchmark to the same bundle
used by the APK. Use the same QuickJS executable and benchmark script
for both revisions. The standalone benchmark fixes the random sequence
to replay the same rally inputs. It is never bundled into the game.

```sh
cat build/desktopAssets/touch.js touch/benchmark.js > build/benchmark.js
"$QJS" build/benchmark.js
```

The first number is a checksum of selected match state and effects.
The second is elapsed milliseconds for 25,000 touch-only steps after
3,000 warmup steps. Alternate run order and compare medians only when
checksums agree. This excludes SDL, rendering, Android and physical input.

</details>

## Launcher artwork

Both game builds stage the same 192 px PNG as the native AppImage.
Android applies its launcher mask to an inset foreground over matching
green. The plain runtime probe keeps its default icon.

---

## Pulse Lab input probe

<details>
<summary><strong>Build Pulse Lab and check a device</strong></summary>

This separate test app counts rising edges using QuickJS. SDL3 owns the
surface and event loop. After the preparation steps above, omit the game flag.

```sh
gradle assembleDebug
bash verify.sh build/outputs/apk/debug/RuntimeProbe-debug-unsigned.apk
```

Preparation checks the SDL and QuickJS source hashes and stages their
notices under the ignored dependency directory. Once the dependencies
and Gradle artifacts are cached, the build also works with
`gradle --offline assembleDebug`. Keep the source archives and Android
toolchain outside Git. Only sign this package with a disposable test key.
After signing, run `bash verify.sh <signed-apk>` again and use
`apksigner verify --verbose <signed-apk>`. Each new test certificate
creates a separate update lineage. Use a disposable installation.

The package check inspects permissions, application ID, SDK levels,
asset inventory, native architectures, ZIP offsets and ELF load alignment.
Run `bash test/check.sh` with Node and QuickJS 2026-06-04
to compare contact sequences including overlapping and simultaneous edges.

### Probe device checks

1. With the device disconnected, open Pulse Lab. Expect 0000 and pads A
   and B. Tap each once for 0002. A short tone tests Android audio focus
   on first contact when sound is available. Silence must not block input.
2. Hold A, add B, release A and then B. Expect two new contacts and two
   distinct highlights, with no repeat while held. A finger stays assigned
   to its initial pad. Try A and B on a keyboard as separate input sources.
3. Press Back to pause. Tap once to resume without incrementing. Use Home
   during contact and return. Expect cleared pads, the same count and a
   paused surface. Back while paused exits. A fresh process starts at zero.
4. Rotate, resize and interrupt audio. Check the safe bounds and legibility.
   Compare physical arm64 and x86_64 emulator results. Record page size
   with `adb shell getconf PAGE_SIZE`. Alignment alone does not establish
   operation on a 16 KB system.

This is an event-driven surface. The count is kept only in memory. It
does not benchmark continuous rendering, music streaming or gameplay
latency. Debug logs contain the count, input mask and pause state.

</details>
