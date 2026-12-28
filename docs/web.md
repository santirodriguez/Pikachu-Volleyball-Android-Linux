# Web game on GitHub Pages

[Play guide](play.md#web) · [Build locally](README.md#web) · [Workflow](../.github/workflows/web-game.yml)

The Pages workflow serves the game directly from this repository. The APK and AppImage release process runs separately.

## Check before publishing

Run `npm ci` and `npm run quality:check` from the repository root. For the browser test, set `PV_CHROME_PATH` to a working Chrome or Chromium executable if Google Chrome is outside the default path. Check the output for a successful offline launch and worker update. A skipped browser test only confirms the static checks.

The [local preview](README.md#web) and these checks do not deploy anything.

## First deployment

1. Confirm permission to distribute the [game and assets](resource-provenance.md) on the web and obtain approval for the exact commit on `main`.
2. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.
3. In **Actions → Publish web game**, choose `main` and enter the full approved SHA. Running this workflow publishes the game publicly.
4. Open the URL from the successful deployment in a signed-out browser. Check the game, **About** version, all six languages, sound after input, update history and offline reload.
5. Once the project URL in the [player guide](play.md#web) works, link the README browser badge to the verified game, restore the “Play in your browser” label and replace the pre-launch message with a play link. Keep the local instructions as a fallback.

The default project path is `/Pikachu-Volleyball-Android-Linux/`. The root opens English.
Only the contents of `dist/` are uploaded. The service worker lives at the project root and the six language paths share its cache.

## Updates and recovery

The workflow runs manually. Neither a push nor a release deploys the site.
For each update, test the browser update prompt from a cached session. To roll back,
review a revert on `main` and publish the corrected SHA. Do not move historical tags.
