<!-- SPDX-License-Identifier: MIT -->
<!-- Copyright (c) 2026 Santiago Rodriguez -->
# Verifying an edition release

The independent series starts at 1.0.0. The [edition history](../CREDITS.md)
records the candidate’s origin. Use the package version for builds.
Do not infer it from the highest tag or retag earlier releases.

1. Identify the source revision. Compare the candidate branch with the intended
   base and record the full commit hash in the review. Confirm the version in
   the package, lockfile, release notes and each localized history. Check
   **About** in Linux and the browser against the package version. On
   Android, open **Options** from the title screen and check the installed
   version name, including the preview suffix on debug builds.
2. Run the pull request checks. Review the unsigned Android package and its
   application ID, version code, permissions, target architectures and alignment.
   Confirm the production ID differs from the preview ID.
3. Run Release Candidate Readiness on the reviewed branch. The workflow
   uploads public artifacts. Record the run, source revision, binary digest,
   startup time and matrix results. Test the exact AppImage on a desktop.
   Retest after changes to the candidate.
4. After an approved merge, verify the integrated revision. Run Android
   candidate in verify mode on main. Compare the unsigned digest with an
   independent build of the same revision. Check that signing credentials
   are configured in this repository without exposing their values.
5. For private testing, use [encrypted delivery](../android/probe/README.md#encrypted-delivery)
   on GitHub Actions with the same commit, digest and a fresh public
   recipient certificate. Verify the downloaded APK and the original signer.
   Public APK uploads require separate distribution approval. The encrypted
   artifact expires after one day and the public upload after seven days.
6. Publishing a release starts the Linux build from the tag. Verify the
   published AppImage against its own checksum and confirm the APK checksum
   separately. Attach the tested APK and its matching `.apk.sha256` file.
   Test both release links as a signed-out reader. Publishing a release
   does not deploy the [web game](web.md).

## Historical downloads

Link to archived notes and source tags in this repository. Publishing an old release
again can run workflows from its tag. Review the tag and automation before
any restoration. Preserve the original binaries and checksums.

## Tags and credits

- For 1.0.0 use `v1.0.0` on the reviewed integrated commit. Before creating any tag, check the exact remote name with `git ls-remote --tags origin refs/tags/v1.0.0`, substituting the intended version. Stop if the lookup fails or the name exists.
- Preserve the inherited tags `v1.1`, `v2.0.0`, `v2.1.0`, `v3.0.0`, `v3.0.1` and `v3.0.2`. Skip occupied versions. Do not reuse or move their tags.
- Use the current edition's published releases for updates. For a stable release, explicitly select **Set as latest release** and check the APK and AppImage from that release. Test Obtainium against published APKs.
- Write credits as names and source links. Review generated release notes for unwanted mentions or requests before publication.
