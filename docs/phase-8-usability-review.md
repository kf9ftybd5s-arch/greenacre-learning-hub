# Phase 8 — User experience refinement

## Implemented in source
- Four shared primary navigation destinations: Home, Learn, Play and My learning. Previous direct routes retained.
- Learn includes Maths, English, Science, Phonics and EAL. My learning brings together progress, rewards, report generation and submission.
- Six Term 2B units link to exact printable topic collections, unit assessments and available mapped Arcade practice or relevant activity centre.
- Subject-specific Arcade entry links and filtered assessment pages.
- Phonics navigation groups contain no more than seven sound patterns. These are browsing groups, not official RWI teaching groups. Focused Learn, Practise, Read and Play activities; Show all available.
- All 18 EAL topic cards have artwork references from existing printable vocabulary illustrations.
- Prominent library search with whole-library option, multi-word matching, result count and show-results button. Term changes retain subject selection.
- Lazy actual pupil-page thumbnails for all 330 generated resources, with a PDF fallback where rendering fails.
- Responsive four-tab navigation, topic cards and focused activity layouts; existing keyboard focus and reduced-motion styling retained.

## Verification
Latest source evaluation: 10,081 catalogue and simulated rendering assertions plus 3,167 presentation assertions passed (13,248 total). 330 resource packs, 4,609 question entries and 2,958 simulated pupil/answer page renderings retained. Hub and Arcade inline script syntax checked. Source tests are in tests/resources.cjs and tests/presentation.cjs.

These are source/markup checks, not a browser-based end-to-end test. The public GitHub Pages address could not be reached from the available tools. Deployment, CSS rendering, accessibility behaviour, actual thumbnail drawing, downloads and audio on real devices are not yet independently verified.

## Live usability acceptance checklist
1. Open the Hub on a desktop, tablet and phone; confirm four visible destinations, no horizontal overflow, and usable learning-support controls.
2. Learn → Maths → Fractions; confirm eight matching printable packs, assessment and related games. Repeat for the other five units.
3. Search “worksheet fractions” across the library; inspect results. Select a subject, switch terms, verify subject retention.
4. Open a resource thumbnail; preview actual pages, download pupil pack and answer guide; test a long workbook separately.
5. Phonics → Set 1 → Group 1 → m; switch between Learn, Practise, Read, Play and Show all. Confirm previous/next navigation and saved practice.
6. EAL: check all three levels, picture previews, learning packs and listening controls.
7. Play: open each subject world from its subject shortcut; check return navigation, existing progress and rewards.
8. My learning: open progress, rewards, reports and submission without losing existing data. Confirm records stay local.
9. Keyboard-only: check focus order, visible focus, Escape where applicable, screen-reader labels and reduced motion. Repeat with text enlarged.
10. Test in current Chrome, Safari and a mobile browser before describing Phase 8 as fully verified.
