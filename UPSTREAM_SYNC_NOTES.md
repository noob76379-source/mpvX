# Rex Player v6.0.0 Sync Audit — mpvX

Target upstream: https://github.com/mpvRex/REX-Player
Release tag: v6.0.0 (commit 63fdaa00736d105ce8712b67f3d634558e9f4f16)
Current upstream master: 9cb1da59edee24374876f1303d3e58ddcdcb000d
Working branch: rex-upstream-sync-v6-no-addons
Base: mpvX master (unchanged)

## Status
- Branch is a safe audit workspace; initial reviewed source/dependency sync has started.
- mpvX master is untouched.
- Source comparison of upstream v6.0.0 tag to current upstream master: 39 commits / 143 changed files.
- Upstream v6.0.0 includes major UI/player changes; current master includes subsequent fixes and enhancements.
- Current mpvX baseline is versionName 4.5.4 / versionCode 214; upstream v6.0.0 is 6.0.0 / 218.
- Both projects currently use applicationId/namespace xyz.mpv.rex. Preserve for update continuity.
- mpvX has custom branding, README, features, and project-specific modifications; do not replace wholesale.

## Upstream master changes spotted since v6.0.0
- Playlist data/repository and Room DB changes, plus schema versions 21 and 22.
- Browser, playlists, You/Recently Played, Shorts and player UI changes.
- Player controls, gesture, playlist loading, playback state, MPV view and activity changes.
- New player managers: audio envelope/scanning, audio filter manager, playback speed controller, skip-silence manager.
- New media utilities: playback-state keys, system CJK font resolver, YouTube utilities, artwork cache.
- Build configuration, manifest, translations and additional unit tests.
- Some yt-dlp IPC/client files are also touched; these must be carefully reviewed to avoid importing addon integration or unnecessarily changing the existing baseline client.
- No Jellyfin files appear in this upstream v6.0.0-to-current-master comparison. Do not import Jellyfin modules or addon UI.

## Safety rules for the port
1. Keep app ID, namespace, app name/icon, mpvX branding and root project name.
2. Keep user data and Room migrations safe; never delete DB/preferences or replace schemas without checking migrations.
3. Exclude REX Ytdlp companion addon-specific settings, install prompts, deep links, IPC hooks and integrations unless an existing mpvX behavior explicitly needs them.
4. Exclude Jellyfin integration entirely.
5. Remove community links/references if present; preserve open-source license/attribution obligations.
6. Port upstream changes in small batches, reviewing diff and tests for each.
7. Do not merge into master or claim a successful build until CI/build and migration checks pass.

## Changes applied so far
- Updated the `mpv-lib` dependency from mpvX baseline `v0.0.9` to upstream current `v0.1.2` (upstream v6.0.0 tag uses `v0.1.0`). This is a contained native playback-engine dependency update; app ID and database files remain untouched.
- Added upstream `OptionedLoadGate.kt`, a small decision helper for a known mini-player playlist navigation fix when the SurfaceView is absent. The helper is currently unconnected to mpvX call paths; it is groundwork only, not a claimed functional fix. Integrating it requires a reviewed `MPVView`/playlist loading port.
- Not yet build-verified. Native library API/runtime compatibility and actual playback need CI/device testing before treating this as release-ready.

## Next steps
- Compare mpvX master against upstream v6.0.0/current master to map divergence.
- Audit database and player lifecycle changes first.
- Port non-addon independent changes, with explicit review of Ytdl-related touched files.
- Build/test via GitHub Actions; report blockers honestly.

## Playback-load integration review (2026-12-21)
- Reviewed upstream `MPVView.playFileWithOptions(...)` and its `surfaceCreated()` pending-load flush against mpvX's `PlayerActivity.loadPlaylistItemInternal()`.
- mpvX currently issues playlist loads as a direct `MPVLib.command("loadfile", playableUri)` from a background coroutine; it does not use upstream's per-file optioned-load path. Therefore the upstream pending-optioned-load mechanism cannot be wired in as a simple replacement without changing load-option semantics and lifecycle timing.
- Kept the helper unconnected rather than force an unsafe integration. It is not a user-facing fix yet.
- Upstream MPVView also contains independent changes to observed property registration, subtitle regional-font resolution, audio performance/filter handling, autoplay preferences, and teardown guards. These require their own preference/API/behavior checks and should be ported as separate batches, not by replacing mpvX's custom MPVView.
- Broad PlayerActivity/PlayerViewModel or Room migrations remain blocked pending a full diff and build/test pass.

## Regional CJK subtitle font fallback port (2026-12-21)
- Ported upstream `SystemCjkFontResolver.kt` into mpvX and updated `MPVView.setupSubtitlesOptions()` to use its effective font resolution for both primary and secondary subtitles when the user's custom font preference is blank.
- This is a contained font-rendering improvement; it does not alter the user's selected custom font or database/preferences schema.
- Resolver source was copied from upstream master. Android API/build compatibility and real-device font rendering are not verified yet; validate on API 29+ and older supported devices, including non-CJK locale and Japanese/Korean/Chinese regional settings.

## Property observer registration improvement (2026-12-21)
- Ported the upstream observer-registration pattern to mpvX `MPVView`: switched the property collection from a map to a list so the same property can be observed in two formats.
- Added registrations for `time-pos` as both INT64 and DOUBLE, plus `seeking`, `core-idle`, `path`, and secondary subtitle scale/position properties used by the current upstream player.
- This matters because the mpv-lib property cache is process-scoped; property reads can otherwise appear stale or stop notifying after native MPV teardown/recreation, and separate format caches require separate observer registrations.
- Kept existing mpvX property observers and custom MPVView behavior. Build and lifecycle/device verification are still pending.

## Pull-request CI improvement (2026-12-21)
- Updated `.github/workflows/build.yml` so pull requests run `./gradlew assembleRelease` without needing the repository's private signing secrets.
- Keystore decoding, APK signing/verification, and signed artifact uploads now run only on pushes to `master`.
- This lets the upstream-sync draft PR provide an actual compile check instead of failing at the secret-dependent signing stage. The workflow itself has not yet been observed completing successfully on this branch.


## CI dependency-resolution blocker and safe adjustment (2026-12-21)
- Retrieved the first failed PR build logs. Gradle failed during dependency resolution before Kotlin compilation: the configured GitHub Pages/JitPack repositories could not resolve `com.github.sfsakhawat999:mpvRex-libmpv:v0.1.2`. This is a publication/resolution blocker, not yet evidence of a source-code compile error.
- Switched the dependency to upstream v6.0.0's `v0.1.0` library version, which is the known upstream release baseline. This avoids assuming that the newer v0.1.2 coordinate is available in the configured artifact repository.
- Triggered a new branch build through the dependency commit. Keep this update provisional until Gradle resolves it and the build completes; if it still fails, inspect artifact publication/repository metadata before making another version change.
- No source files, app ID, database schema, or user data handling were changed as part of this dependency-resolution fix.


## HTTP playback header batch build fix (2026-12-21)
- Added the missing `PlaybackHttpHeaders` import in `PlayerActivity.kt` after PR CI reported unresolved references during Kotlin compilation.
- Fix commit: `c4eeee6492a663b66e1ef473ab946021457c09b4`.
- GitHub Actions `assembleRelease` passed on this commit (run 50868545083). This verifies compilation/package assembly only; device playback/header behavior still needs testing.
- Next feature candidates from upstream are playlist/database improvements and playback manager features. They are not being bulk-copied: Room schema changes and player speed/skip-silence managers require compatibility and lifecycle integration review. Yt-dlp/Jellyfin-related work remains excluded.


## M3U regression fixture sync (2026-12-22)
- Added upstream's regression fixture for issue #508 to mpvX's existing M3UParserTest: a playlist containing multiple plain radio stream URLs plus an .m3u8 stream entry must parse as four normal playlist items (not be misclassified as an HLS segment playlist).
- This is a test-only addition; it does not change parsing behavior or add any yt-dlp/Jellyfin integration.
- Commit: 58ba966a8bf59c9645f1dd4add2274ae70fb5c52. Awaiting PR CI for this commit.
