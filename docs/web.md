# Web game on GitHub Pages

[Play guide](play.md#web) · [Build locally](README.md#web) · [Workflow](../.github/workflows/web-game.yml)

The repository serves the game itself. No landing page, second repository or custom domain is required.

## First deployment

1. Verify distribution permissions for the game and its assets. Review the exact commit on `main`.
2. In **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source.
3. In **Actions → Publish web game**, choose `main` and enter the full approved SHA. Running this workflow publishes the game publicly.
4. Open the deployment URL from the successful job. Verify the game, About version, locale switch, sound after input, and offline reload. Check that the public URL matches the button before promoting it.

The default project path is `/Pikachu-Volleyball-Android-Linux/`. The root opens English.
Only the contents of `dist/` are uploaded. The service worker lives at the project root and the six language paths share its cache.

## Updates and recovery

The workflow runs manually. Neither a push nor a release deploys the site.
For each update, test the browser update prompt from a cached session. To roll back,
review a revert on `main` and publish the corrected SHA. Do not move historical tags.
