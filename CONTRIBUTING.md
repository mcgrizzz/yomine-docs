# Contributing to the Yomine docs

Yomine changes quickly, so documentation should change with the app. Treat incorrect docs as a bug: report it, fix it with the related code change, or leave a clear note about what needs verification.

## Report a docs issue

Open a GitHub issue when you find:

- Instructions that no longer match the app.
- Missing setup steps for Anki, Yomitan, asbplayer, mpv, dictionaries, or mining.
- Unclear wording, labels, or screenshots.
- Broken links or missing pages.
- A common workflow that should have an example.

Include the Yomine version, operating system, and the exact page or section that needs work.

## Capture screenshots and recordings

Screenshots should show one idea at a time. Prefer PNG or WebP, crop to the Yomine window, and avoid personal deck names, media titles, browser tabs, or file paths when possible.

Recordings should be short. Prefer MP4 or WebM, keep them around 10–20 seconds, and show the complete interaction without unrelated setup.

Visuals still needed:

1. First-run setup banner with the setup checklist open.
2. **File** menu open, including **About Yomine**.
3. **About Yomine** dialog showing the version and update controls.
4. **Settings → Anki** with notetype mappings and the Yomitan URL/status visible.
5. Results table with `+` mine buttons and at least one mined check mark.
6. Sentence row with timestamp seek controls and knowledge underlines.
7. **Settings → Appearance** showing sentence marking and underline toggles.
8. **Mining → Frequency Dictionaries** dialog.
9. **Settings → WebSocket Server** showing asbplayer and mpv status.
10. A short one-click mining recording from `+` button to mined check mark.

## Writing standards

Use these rules when editing docs:

- Start with the user's workflow or the symptom they see. Explain buttons and menus only when they help finish the task or recover from a failure.
- Put prerequisite concepts first. Install and setup pages should come before mining workflows.
- Keep pages skimmable. Use descriptive headings, short paragraphs, and task-focused lists.
- Use the app's exact UI labels, including menu paths like **Settings → Anki**.
- Repeat important setup constraints where users need them. For example, Anki must be open anywhere AnkiConnect behavior is explained.
- Avoid duplicating full procedures across pages. Link to the canonical page when a workflow needs more detail.
- Prefer version-agnostic filenames such as `Yomine_…_x64-setup.exe` unless a specific release is the point.
- Mark partial coverage clearly. If a page covers only the common path, say so near the top.

## Maintenance checklist

When Yomine changes, update docs in the same change set when practical:

1. Check changed UI labels, menus, settings, and release assets.
2. Update the workflow page that teaches the successful path.
3. Update the Troubleshooting page if the change creates, removes, or renames a failure state.
4. Update reference pages only if labels, controls, or supported formats changed.
5. Add or replace screenshots when the visible UI changes.
6. Run the docs build before publishing.
