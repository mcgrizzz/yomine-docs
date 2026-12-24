# Capture audit and handoff

> Safety: the capture rig never deletes Anki notes or empties a deck. Repeat captures use a disposable profile or fresh fixture and fail safely on duplicates.

This file is the tracked checkpoint for the documentation media pass. The capture rig lives at `../capture/`, outside the nested `starlight/` Git worktree.

## Capture policy

Every retained asset must answer one reader question on a named page. Prefer one current, tightly cropped still over multiple near-duplicates. Use video only when state changes over time are the lesson.

The subtitle fixture under `capture/fixtures/` is private capture infrastructure. It is not a public example SRT and must not be copied into the documentation site.

## Manifest disposition

### Keep and recapture

- `setup-banner`: first-run tool download state.
- `welcome-screen`: where a first session starts.
- `status-indicators-yellow` and `status-indicators-green`: disconnected and ready integration states.
- `appearance-settings`: knowledge-underline color legend.
- `frequency-dictionaries`: installed dictionaries and weights.
- `results-table`: full workspace orientation.
- `filter-bar`: all filter controls in one readable crop.
- `knowledge-underlines`: a sentence with at least three knowledge states.
- `frequency-analyzer-results`: manual results and export views.
- `anki-settings`: settled mappings and reachable Yomitan state.
- `term-row`: current checkbox, occurrence navigation, timestamp, and pickaxe control.
- `definition-popover`: current Mine, Queue, and card-format controls.
- `mpv-launch-menu` and `asbplayer-load-dialog`: player-specific procedures.
- `seek-clip`: the distinct Yomine-to-player seek behavior.

### New or replaced

- `install-windows-security` and `install-macos-security`: manual OS-owned confidence points.
- `setup-core-ready`: replaces the ambiguous one-state setup checklist.
- `setup-integrations-ready`: shows optional mining/player integrations ready.
- `selection-details`: replaces `batch-bar` and includes per-term card formats.
- `sentence-conflict`: conflict explanation and available choices.
- `mining-progress`: focused row, progress counter, and Cancel.
- `first-session-clip`: replaces the overlapping advanced hero and single-mine clips with definition → Mine → success.

### Retire after documentation rewiring

- `setup-checklist.png`
- `batch-bar.png`
- `ignore-clip.*` and `ignore-poster.webp`
- `hero.*`, `hero-clip.*`, and `hero-poster.webp`
- `mine-clip.*`, `mine-poster.webp`, and any unreferenced `mined-check.png`
- Superseded `analyzer-start.png` and `analyzer-during.png`

Do not delete a published file until its current MDX reference has been removed. After rewiring, the asset-reference check must report no orphaned imports or public media.

## Render handoff

From `capture/`:

1. Run `npm run plan` and review the grouped automatic/manual plan.
2. Run `.\\capture.ps1` to produce automatic captures and post-process clips.
3. Follow every `MANUAL` skip instruction and place those files in `capture/out/`.
4. Report any skipped automatic entry instead of substituting a different UI state.

Required new outputs:

| Output | Must visibly prove |
| --- | --- |
| `install-windows-security.png` | Yomine identity and the Windows continue action |
| `install-macos-security.png` | Yomine identity and the macOS install/security action |
| `setup-core-ready.png` | Core tools ready; integrations clearly separate |
| `setup-integrations-ready.png` | Anki, Yomitan, and at least one player path ready |
| `selection-details.png` | Selected count, Details panel, and per-term card formats |
| `sentence-conflict.png` | Why a conflict exists and the available resolution choices |
| `mining-progress.png` | Current term, progress count, focused row, and Cancel |
| `first-session.webm` / `.mp4` | Inspect definition, Mine, and completed check state |

Before handoff, check that controls are legible at documentation width, the current Yomine labels are visible, and no personal paths, usernames, decks, browser data, or unrelated windows appear.
