# Web game on GitHub Pages

[Play guide](play.md#web) · [Build locally](README.md#web) · [Workflow](../.github/workflows/web-game.yml)

The Pages workflow serves the game directly from this repository. The APK and AppImage release process runs separately.

## Check before publishing

Run `npm ci` and `npm run quality:check` from the repository root. For the browser test, set `PV_CHROME_PATH` to a working Chrome or Chromium executable if Google Chrome is outside the default path. Check the output for a successful offline launch and worker update. A skipped browser test only confirms the static checks.

The [local preview](README.md#web) and these checks do not deploy anything.

## Production

[Open the game](https://santirodriguez.github.io/Pikachu-Volleyball-Android-Linux/) · [Player guide](play.md#web)

The project root opens English. GitHub Pages uses **GitHub Actions** as its source.

The production build generates [a sitemap](https://santirodriguez.github.io/Pikachu-Volleyball-Android-Linux/sitemap.xml) and language links for the game and update history. Keep the Pages URL and translations in [pages-metadata.cjs](../scripts/pages-metadata.cjs) in sync with the site. When replacing [the preview](social-preview.png), also upload it in GitHub’s social preview settings. The preview and sitemap stay out of the offline cache.
Only `dist/` is deployed. The service worker at the project root shares a cache across all six languages.

1. Confirm distribution rights for the [game and assets](resource-provenance.md) and approval for the exact commit on `main`.
2. In **Actions → Publish web game**, select `main` and enter the full reviewed commit SHA. Running the workflow publishes the game publicly.
3. Check the deployment URL while signed out. Verify **About**, the six languages, sound after input, update history and offline reload.

## Updates and recovery

The workflow runs manually. Neither a push nor a release deploys the site.
For each update, test the browser update prompt from a cached session. To roll back,
review a revert on `main` and publish the corrected SHA. Do not move historical tags.
