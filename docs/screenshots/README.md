# Linux gallery

[Back to the game](../../README.md) · [Desktop checks](../v3-manual-qa.md)

Captured from the **1.0.0 Linux release candidate**. Pause with **Esc** and open **About** to check your installed version.

| First rally | Pause menu |
| :---: | :---: |
| [![The first rally](native-gameplay.png)](native-gameplay.png) | [![Pause menu at sunset](native-menu.png)](native-menu.png) |

<details>
<summary><strong>Restart confirmation</strong></summary>

![Restart confirmation with Cancel selected](native-confirmation.png)

</details>

## Capture source

[Release Candidate Readiness · build A](https://github.com/santirodriguez/Pikachu-Volleyball-Android-Linux/actions/runs/52148399850)
used [commit 077de54](https://github.com/santirodriguez/Pikachu-Volleyball-Android-Linux/commit/077de54f18280c04e882469f61857c460da9e643).
The images above are stored in Git and remain available when the temporary build expires.

Candidate AppImage SHA-256

`087be19cdd75accec0421d0b773da250082782c44ac9d758e94afe23c0a77ebd`

## Capture method

- **First rally** · Run the extracted AppImage with SDL dummy video and audio, software rendering and fresh preferences. Send Enter during the intro and read the frame before presentation. The ball position can vary between runs.
- **Pause and confirmation** · Use the [native builder](../../scripts/build-native-appimage.sh) self-test frames from the same build, `native-menu-framebuffer.bmp` and `native-menu-modal-framebuffer.bmp`.

All three images are lossless RGB PNGs at the original 1024 × 720 resolution.
For desktop and accessibility checks, see the [manual walkthrough](../v3-manual-qa.md).
