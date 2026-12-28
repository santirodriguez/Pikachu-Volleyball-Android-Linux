# Pick your court

[Home](../README.md) · [Android](#android) · [Linux](#linux) · [Web](#web) · [All keys](#keyboard)

## Android

<a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/santirodriguez/Pikachu-Volleyball-Android-Linux"><img src="https://raw.githubusercontent.com/ImranR98/Obtainium/6d104b8a485e03a9c6d9ef8b6986f55b5291cc2e/assets/graphics/badge_obtainium.png" width="220" alt="Get it on Obtainium"></a>

**Android 8.0+** · 64-bit ARM or x86 · Solo · Offline

**With [Obtainium](https://github.com/ImranR98/Obtainium)**, tap the Obtainium badge on your phone.
If the link doesn’t open, choose **Add app** in Obtainium and paste this repository URL.

```text
https://github.com/santirodriguez/Pikachu-Volleyball-Android-Linux
```

**By hand**, open [Releases](https://github.com/santirodriguez/Pikachu-Volleyball-Android-Linux/releases) and look under **Assets** for the signed `.apk` and its `.apk.sha256` file.
[Verify the download](#checksums), open the APK and follow the installer.

Both options need a published APK. If you only see an AppImage, the Android build isn’t available in that release.
You can keep the preview installed. It has separate settings.

### Touch

1. **Play** starts a match on the right. First to 15 wins by default.
2. **Ready** gives you time to aim. Slide to change direction or lift your thumb to cancel.
3. **Layout A** uses the top of the pad to jump. **Layout B** gives you a separate Jump button. Hold either through the serve.
4. **Wait for the ball.** Tapping ⚡ during the countdown won’t save a hit for later.

### Practice

| Want to… | Open |
| :--- | :--- |
| Move or tune the pad | **Back → Touch controls** changes the pad’s side, size, opacity and sensitivity. Your player stays on the right. |
| Warm up without keeping score | **Free practice** |
| Play for double points | In **Options**, cycle the mode to **Gold**, then tap **Play**. Aim for the moving gold strip. |

[Gamepad and keyboard on Android](../android/probe/README.md#external-controls) · [Android build guide](../android/probe/README.md)

## Linux

<a href="https://github.com/santirodriguez/Pikachu-Volleyball-Android-Linux/releases"><img src="buttons/linux.svg" width="220" alt="Download for Linux"></a>

**x86_64** · Solo or two players · Offline

1. Under **Assets**, download the AppImage and `SHA256SUMS.txt` from the same release.
2. [Check the download](#checksums), then open the file’s properties and allow it to run as a program.
3. Open the AppImage. Press **Enter** during the intro to play on the right.

Prefer the left side? Wait for the menu and choose the solo match with **Z**.
Changing language on Linux keeps your score and position.

## Web

**Keyboard · One or two players** · [Run locally](README.md#web)

The hosted game isn’t live yet. You can play this edition on your own computer.
Once it opens, press **Enter** for solo play or hold **↓** and press **Enter** for two players.

Press **Esc** to change languages. **About → What’s new** opens the update history in a new tab.
For offline play, let the production build finish loading while online.

<details>
<summary>Where will the hosted game live?</summary>

The planned address is `https://santirodriguez.github.io/Pikachu-Volleyball-Android-Linux/`

The [Pages workflow](web.md) publishes the game separately from the Android and Linux downloads.

</details>

## Keyboard

**Two players** · Hold **↓** and press **Enter** during the intro. Share the keyboard, not the blame.

| Action | Player 1 | Player 2 |
|---|---|---|
| Move left / right | `D` / `G` | `←` / `→` |
| Jump | `R` | `↑` |
| Move down | `V` | `↓` |
| Down-right shortcut | `F` | — |
| Power Hit | `Z` or `Left Shift` | `Enter` or `Right Control` |
| Pause menu | `P` or `Esc` | `P` or `Esc` |
| Practice ball reset | `B` | `B` |

Jump and hit to spike. Move sideways and hit on the ground to dive.
Open **Controls** to reassign keys or restore either player’s defaults.

<details>
<summary><strong>Keypad, menus and pause</strong></summary>

- Keypad Enter also works for Player 2 unless you reassign it or replace Enter.
- **Esc** backs out of a submenu or cancels a dialog. **Shift + Tab** moves backward. **Enter** confirms.
- Music pauses with the match and continues when you resume.

</details>

## Checksums

<details>
<summary><strong>Verify a release on Linux</strong></summary>

In the download folder, keep the filenames unchanged. For the AppImage, run

```sh
sha256sum -c SHA256SUMS.txt
```

For the Android release, download both files to the same folder and replace the example version if necessary.

```sh
sha256sum -c Pikachu-Volleyball-1.0.0.apk.sha256
```

Look for `OK` next to the file you downloaded. If verification fails, stop and check the release and filename.

</details>

[Back to the game](../README.md) · [Earlier Linux releases](https://github.com/santirodriguez/Pikachu-Volleyball/releases)
