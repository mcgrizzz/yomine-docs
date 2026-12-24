# Contributing to the Yomine docs

Yomine changes quickly, so documentation should change with the app. Treat incorrect documentation as a product bug and update it with the related user-facing change whenever practical.

## Audience

Assume readers understand Anki and the idea of vocabulary mining. They may know Yomitan, asbplayer, or mpv, but the docs must explain what Yomine expects from each integration.

Do not turn the Yomine docs into general Anki or Yomitan manuals. Link to the authoritative project when a prerequisite needs installation or general configuration.

## Choose one documentation type

Every page must have one primary job:

- **Tutorial:** lead a learner to a successful outcome. Make choices for them and avoid optional branches until success.
- **How-to guide:** help a capable user complete one specific task or fix one symptom.
- **Explanation:** clarify how or why the system behaves as it does. Do not embed a setup procedure.
- **Reference:** provide complete, structured facts for lookup. Do not teach a workflow.

The home page may route among all four needs. Other pages should not mix them merely because their subjects are related.

## Writing standards

- Lead with the reader's outcome, symptom, or question.
- Use exact UI labels such as **Settings → Anki**. Trace action handlers in the current app before describing a workflow; existing docs and screenshots can be stale.
- Use numbered lists only for sequences; use bullets for choices and tables for mappings.
- Start steps with a bold imperative phrase that can be skimmed alone.
- Put defaults, ports, URLs, and formats in tables or clearly labeled lines.
- Keep information needed to finish a step visible beside that step.
- Use `MenuPath` for app and menu navigation, and `Checkpoint` for an observable stopping point. Replace prose with these landmarks rather than saying the same thing twice.
- Place screenshots beside the action they explain. Prefer a focused capture of the relevant controls over a whole settings window.
- Start the first-card flow with the reader's own content. Mining uses one queue flow for one or several cards.
- Check onboarding from both a fresh setup and an existing mining setup. Explain prerequisites before settings that depend on them.
- Give external setup links a clear stopping point and return step. After a first card, offer source choices equally; keep automation and recovery optional.
- Keep task paragraphs short and avoid repeating a heading in its first sentence.
- Keep source guides to the source's setup and loading steps, with a short mining prompt. Avoid repeating the full first-card tutorial or adding routine follow-up sections.
- Maintain one canonical procedure and link to it from other guides.
- A disclosure should answer a different question, not repeat the steps above it. Use `Disclosure` with `variant="troubleshooting"` for problems (amber warning icon), or its default information style for optional details.
- Link to other tools' installation guides instead of copying their instructions.
- Describe what Yomine detects or fills automatically; only ask readers to configure what needs their input.
- Use a concrete note type and sample values when explaining field mappings. Let screenshots carry visible field names; use the text for decisions and actions.
- Try tutorial files with an existing Anki collection as well as an empty one. A sample should not promise a fixed list of unknown words.
- Links described as downloads should download the file.
- Prefer version-independent filenames unless a specific release is the subject.
- End procedures with an observable success state or the relevant troubleshooting section.

## Screenshots and recordings

- Show one idea at a time and crop to the Yomine window.
- Remove personal deck names, media titles, browser tabs, and file paths.
- Prefer PNG or WebP screenshots.
- Keep recordings around 10–20 seconds and provide controls plus a written equivalent.
- Avoid autoplay. Respect readers who reduce or disable motion.
- Capture the current app and show the state the reader is trying to reach. Update visuals whenever labels, layout, or visible state changes.

## Maintenance checklist

1. Review the source mapping in `DOCS_SYNC.md`.
2. Update the canonical how-to or tutorial for changed behavior.
3. Update explanation only when the mental model changed.
4. Update reference for labels, controls, defaults, formats, or states.
5. Add or revise troubleshooting when the failure surface changed.
6. Preserve old routes with an intent-relevant redirect.
7. Replace stale screenshots or recordings.
8. Run the production build and verify internal links.

## Report a docs issue

Open an issue at <https://github.com/mcgrizzz/Yomine/issues> with the Yomine version, operating system, page or section, and the expected behavior.
