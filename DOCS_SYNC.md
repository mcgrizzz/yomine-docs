# Product-documentation source map

The user documentation was checked against:

- **App release:** `v0.8.0` (`5a84e550ca3ad0a7ed1d6afe48127a3d842ce0ff`)
- **Synced:** 2026-12-23

## Review only changes after the marker

From the docs repository, update a sibling Yomine checkout and inspect commits after the marker:

```sh
git -C ../../yomine fetch
git -C ../../yomine log --oneline v0.8.0..origin/main
```

After verifying every user-facing change, update the release and date above. Read the release's code, not `main`: readers have the release.

## Authoritative sources

| Product source | Documentation responsibility |
| --- | --- |
| `src/core/models.rs` | Supported source formats and timestamp capabilities |
| `src/core/settings.rs` | Persisted defaults, ports, URLs, weights, appearance, and table settings |
| `src/core/pipeline.rs` and `src/segmentation/` | Content-processing explanation |
| `src/anki/` | Knowledge states, field mappings, sentence matches, and comprehension |
| `src/yomitan/mod.rs` | Definitions, card formats, and Yomitan API behavior |
| `src/mpv/types.rs` and `src/mpv/manager.rs` | mpv endpoints, detection, and seeking |
| `src/websocket/` and `src/player/` | asbplayer connection and player-mode behavior |
| `src/tools/analysis/` | Frequency Analyzer inputs, balancing, progress, and output |
| `src-tauri/src/commands/setup.rs` | Setup-checklist readiness signals |
| `src-tauri/ui/src/lib/stores/setup.ts` | Conditions that keep the setup banner visible |
| `src-tauri/ui/src/lib/components/` | Current labels, menus, dialogs, tooltips, and visible states |
| `src-tauri/ui/src/lib/stores/` | User-visible state transitions and refresh behavior |
| `assets/recommended_dictionaries.json` | Recommended dictionary metadata |
| `src-tauri/tauri.conf.json` | Packaged application and updater behavior |
| `.github/workflows/release*.yml` | Published installer types and release artifacts |

## Canonical documentation ownership

| Subject | Canonical page |
| --- | --- |
| Preparing Anki and Yomitan from scratch | `getting-started/setup.mdx` |
| Connecting a working mining setup to Yomine | `getting-started/connect.mdx` |
| First successful card | `getting-started/first-card.mdx` |
| Changing existing Anki settings | `guides/anki.mdx` |
| Local video and mpv setup | `guides/local-media.mdx` |
| asbplayer setup | `guides/players.mdx` |
| Books and text | `guides/books.mdx` |
| Batch retry and undo | `guides/batch-recovery.mdx` |
| Queue selection and review | `guides/mining.mdx` |
| Dictionary management | `guides/frequency-dictionaries.mdx` |
| Frequency Analyzer procedure | `guides/frequency-analyzer.mdx` |
| Product mental model | `explanation/how-yomine-works.mdx` |
| Word colors, underlines, and Term column symbols | `reference/colors.mdx` |
| Knowledge and mined states | `explanation/vocabulary-states.mdx` |
| Frequency model | `explanation/frequency-ranking.mdx` |
| Integration responsibilities | `explanation/integrations.mdx` |
| UI controls | `reference/interface.mdx` and `reference/results.mdx` |
| Defaults | `reference/settings.mdx` |
| Supported formats | `reference/formats.mdx` |
| Failure recovery | `guides/troubleshooting.mdx` |

When another page needs the same material, summarize only what is necessary and link to the canonical owner.

## Values that commonly drift

Verify these directly from source during every sync:

- Supported file extensions
- Anki known interval default
- Yomitan URL
- asbplayer port and poll interval
- mpv path and platform endpoints
- Setup-banner completion rules
- Underline states, colors, and Term column symbols
- Release asset names and installer availability
- Results-table columns and visibility rules
- Status colors and active-player behavior

This marker covers `src/content/docs/` and its supporting contributor files. The screenshot capture rig is maintained separately.

## Held for the next release

These are on the app's `main` (`65ab6d4`, 2026-12-23) but not in 0.8.0. Leave them out until they ship, or cover them with the version notice:

- One Settings window, profiles in the top bar, and a Help menu
- **Batches** renamed to **Batch History**
- Pool mining and matching shows with TMDB
- Mining options, and more automatic picking rules
- Hiding words auto mode skips

## Notes from the last review

Every page was compared with the 0.8.0 code, and the word colors, analyzer, dictionaries, and mining a word were also checked in the running app.

- Common particles are on the default Ignore List, so they get green underlines.
- Punctuation gets a red underline, which looks like an app bug. Remove the note in `reference/colors.mdx` once it's fixed.
- Issues #235–#248 list known app bugs. Don't describe those behaviors as intended.

Additional sources: `src/media/`, `src/epub.rs`, `src/anki/tsunagi.rs`, `src-tauri/src/batches.rs`, `src-tauri/ui/src/lib/stores/auto.ts`, `src-tauri/ui/src/lib/stores/file.ts`, and the Anki, Local Media, Auto Mode, Profiles, EPUB, and batch dialogs.

| Subject | Canonical page |
| --- | --- |
| First verified Anki card | `getting-started/first-card.mdx` |
| Local video, ffmpeg, pairing, media fields | `guides/local-media.mdx` |
| EPUB and text | `guides/books.mdx` |
| Automatic picks and review | `guides/auto-mode.mdx` |
| Retry, missing media, uncertain outcomes, undo | `guides/batch-recovery.mdx` |
| Separate saved settings and history | `guides/profiles.mdx` |

## Release check

- Compare changed menus, defaults, field mappings, formats, and failure states with these guides.
- Check which features are in the published release. The version notice stays silent for 0.8 and later; update its target before documenting an unreleased workflow.
- Review screenshots and recordings against the current app. Capture real app windows with sample data; do not substitute illustrations for screenshots.
- Run `npm run check:docs` to build MDX and check generated local links, anchors, images, and video sources. Pull requests run this check automatically.
- Rebuild the static site after an app release using the docs deployment workflow. A daily scheduled deployment also refreshes installer links and version notices; it can lag a new release by up to a day.
- After deployment, inspect desktop/mobile navigation, downloads, new workflows, and keyboard access. The local build does not verify external services or published hosting.

`word-*.png`, `analyzer-*.png`, `frequency-dictionaries.png`, and `app-overview.png` come from the 0.8.0 app with made-up subtitles and a stand-in Anki. The app's `docs/TESTING_THE_APP.md` describes that setup. The comprehension interval was checked against `src/anki/state.rs`, `src/anki/comprehensibility.rs`, and `src-tauri/src/dto.rs`: it controls credit and markings, not whether an established vocabulary match is filtered.
