# Docs sync marker

These product docs reflect the Yomine app as of:

- **App commit:** `1e54e41` — `origin/main`, "feat: Shift+Hover definitions
  everywhere, column customization (#122), asbplayer awareness".
- **Synced:** 2026-07-15.

## Updating the docs next time (look forward only)

Only review app commits **after** the hash above. In the app repo
(`../../yomine`, adjust as needed):

```sh
git -C ../../yomine fetch
git -C ../../yomine log --oneline dd791c2..origin/main          # everything new
git -C ../../yomine log --merges --oneline dd791c2..origin/main # just the merged PRs
```

Read the user-facing changes, update the affected pages under
`src/content/docs/`, then bump the **App commit** hash and **Synced** date above
to the new `origin/main` head.

## Included in the 1e54e41 sync (from 6f6547b)

Reviewed `6f6547b..1e54e41` — commit `1e54e41` (the only feature commit;
`2078792` is a 0.6.3 → 0.6.4 version bump with no user-facing change, and the
docs read the version dynamically):

- **Shift+Hover definitions everywhere** — the definition popover now opens on
  any word in an example sentence, not just the term in the Term column
  (Yomitan does its own longest-match/deinflection from the hovered word).
  Reflected in `guides/mining-results.mdx` ("Quick definition"),
  `reference/interface.mdx` (Results table, Sentence row), and
  `reference/shortcuts.mdx`.
- **Column customization** (#122) — right-click the term-table header and
  choose **Edit columns…** to reorder columns (drag) or hide them (untick);
  the **Term** column always stays visible. This **replaces the "Show JLPT
  tags" checkbox in Settings → Appearance** — the per-term JLPT tag is now the
  JLPT column, hidden/shown like any other. Reflected in
  `reference/interface.mdx` (Results table + Appearance bullet) and the
  `guides/mining-results.mdx` Appearance-settings image alt.
- **Card-format picker** — when more than one Yomitan term card format exists,
  the popover adds a **Card format** picker (deck · note type) and remembers
  the choice. Reflected in `guides/mining-results.mdx` ("Quick definition").
- **asbplayer awareness** — Yomine tracks whether the loaded video is
  asbplayer's active tab; the asbplayer indicator turns yellow when it is not,
  since mined audio/screenshots come from the active tab, and a marker beside
  the loaded title reports active-tab state. Reflected in `guides/players.mdx`
  (Status indicators + Load from asbplayer) and `reference/interface.mdx`
  (Status indicators).

Considered, no doc change needed:

- **Popover Mine disabled while a batch selection is active** (Queue instead) —
  an in-app guardrail explained by the button tooltip.
- Internal refactors (segment lookup plumbing, card-format DTOs, bound-media
  polling gating) — no new UI or setting.

Screenshots to re-capture (app UI changed; `capture/` rig, tracked
separately): **appearance-settings.png** no longer has the JLPT toggle. New
shots worth adding: the **Edit columns…** header menu, the sentence-word
Shift+Hover popover, and the asbplayer active-tab marker.

## Included in the 6f6547b sync (from dd791c2)

Reviewed `dd791c2..6f6547b` — the MPV launcher, per-definition mining, and
mining QoL (#124, commit `c83c9af`):

- **MPV launcher** (#89) — the mpv status indicator is now a menu with
  **Launch video in MPV…** (picks a video and opens mpv on the IPC endpoint
  Yomine already polls; disabled while mpv is already connected) and a
  **Locate mpv…** fallback that persists a new **mpv path** setting
  (default `mpv`, i.e. from `PATH`). Reflected in `guides/players.mdx` (new
  "Launch mpv from Yomine" / "Start mpv manually" subsections),
  `getting-started/setup.mdx` (mpv bullet), and `reference/interface.mdx`
  (Status indicators).
- **Per-definition mining** — the Shift+Hover popover now shows **+ Mine** and
  **Queue** on each dictionary entry (mine or batch-select that specific
  Yomitan definition) instead of a single footer button that always used the
  first definition. Reflected in `guides/mining-results.mdx` ("Quick
  definition") and `reference/interface.mdx` (Results table, Term row).
- **Player-mode clarity** — the active player's indicator is highlighted, and
  tooltips note that mined cards get audio/screenshots only in asbplayer mode
  (mpv seeks but captures no media). Reflected in `guides/players.mdx`
  (Status indicators). The asbplayer-vs-direct mining path was already
  documented in the `guides/watch-and-mine.mdx` and `guides/anki.mdx` Asides.

Considered, no doc change needed:

- **Mining fixes** (cloze occurrence bolding for inflected forms like 沈めて,
  jp-deinflector non-3-byte-char guard, player-store dynamic import) — bug
  fixes with no new UI or setting.
- **Multi-select UI hides while mining is unavailable / selection survives
  connection blips** and **dismissing the popover no longer toggles the
  clicked row's selection** — behavior refinements the docs already imply.

## Included in the dd791c2 sync (from 4148348)

Reviewed `4148348..dd791c2` — the Shift+Hover Yomitan definition popover
(#113/#123):

- The Shift+Hover popover interaction was already documented in the prior sync,
  but #113 also **enriched the popover** (reading, frequency ranks, Yomitan
  definition, and a **+ Mine** button) and added a **definition popover scale**
  control to **Settings → Appearance**. Reflected in `guides/mining-results.mdx`
  ("Quick definition") and `reference/interface.mdx` (Results table + Appearance).

## Included in the 4148348 sync

Reviewed against the app source and reflected in the docs:

- **JLPT tags + level filtering** (#112) — the JLPT filter-bar chips
  (`guides/mining-results.mdx`, `getting-started/first-session.mdx`,
  `reference/interface.mdx`, `reference/shortcuts.mdx`) and the per-term JLPT tag
  + its **Settings → Appearance** toggle.
- **Multi-select + batch mining + shared-sentence conflict dialog** (#114/#119) —
  the selection checkboxes, the **Mine N** queue bar (timestamp order,
  cancellable, failures collected, Anki opened for review), and the conflict
  dialog (`guides/watch-and-mine.mdx` "Mine several at once",
  `guides/mining-results.mdx`, `reference/interface.mdx`, `reference/shortcuts.mdx`).
- **Definition popover** — Shift-hover a term to preview its definition
  (`guides/mining-results.mdx`, `reference/interface.mdx`, `reference/shortcuts.mdx`).
- **asbplayer load naming** (name after the subtitle file, not the tab) —
  `guides/players.mdx`.

Considered, no doc change needed:

- **Tokenizer overhaul** (#102, in this merge) — improves segmentation accuracy
  but exposes no new UI or setting.

## Not covered by this marker

This marker tracks the **product docs** (`src/content/`) only. It does not track
the `capture/` screenshot rig or its README, which are internal tooling and are
not versioned against the app's `main`.

## §2 — Readability / formatting rules

- Steps: bold imperative first phrase; skimming only the bold must suffice.
- Numbered lists = sequences ONLY. Options → bullets; option+outcome → table.
- Defaults, ports, URLs, formats → tables or bold-labeled lines, never
  mid-sentence.
- System behavior / caveats → Aside or collapsed details, never inline in a
  step flow.
- Conditional features open with a "Requires:" line in one fixed format.
- No sentence over ~20 words in a step. No paragraph over 2 sentences on a
  task page. No section-opening sentence that restates its heading.
- Max one "see also" link per section (troubleshooting excepted).
- Every H2 on a tutorial/workflow page should fit one screen with its
  screenshot.
