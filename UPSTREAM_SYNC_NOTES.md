# Rex Player v6.0.0 Upstream Sync Notes

Target upstream: https://github.com/mpvRex/REX-Player
Target upstream release: v6.0.0
Working branch: rex-upstream-sync-v6-no-addons
Base branch: master (kept unchanged)

## Requirements
- Keep mpvX app identity and branding.
- Sync upstream v6.0.0 features and fixes where compatible.
- Do not bring in the optional REX Ytdlp companion-addon integration.
- Do not bring in Jellyfin integration.
- Remove community links/references.
- Preserve mpvX-specific features and existing user data.
- Verify database migrations, app ID/install continuity, dependencies, native libmpv, and CI before considering merge.

## Initial configuration differences
- mpvX currently reports versionName 4.5.4 / versionCode 214.
- Upstream v6.0.0 reports versionName 6.0.0 / versionCode 218.
- Both currently use namespace/applicationId xyz.mpv.rex; preserve this for upgrade compatibility.
- Upstream has newer AGP/Kotlin versions and mpv-lib dependency; these require build validation rather than blind copying.
- mpvX root project name is mpvX; upstream root project name is mpvEx. Keep mpvX.
- Upstream has additional AIDL build support and a temporary perf build type; assess whether each is required before adopting.

## Sync approach
1. Compare source trees and identify upstream changes vs mpvX custom code.
2. Port upstream changes in small logical batches, excluding Ytdlp and Jellyfin feature paths.
3. Keep mpvX branding, app identity, community-link removals, and custom behavior.
4. Review Room schema/migrations, preferences, navigation, playback lifecycle, permissions, native dependencies, and release config.
5. Run CI and build/test variants; document any checks that cannot be run here.

This is a migration checklist, not a claim that the sync or tests are complete.
