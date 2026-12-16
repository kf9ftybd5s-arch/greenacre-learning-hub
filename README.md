# greenacre-learning-hub
Interactive Year 4 educational games and learning resources.

## Learning Resources

Open `index.html#resources` for the printable resource library. `resources-data.js` is the resource catalogue; `resources.js` renders previews and creates A4 PDFs in the browser using the existing PDF assembler. No pupil details are collected by the library.

To add an original generated pack, append a catalogue entry with a unique `id`, `subject`, `topic`, `term`, `level`, `type`, `minutes`, `title`, `description`, `pages` (each with `label`, `intro`, and `items` as `[question, answerSpaceLines]` pairs), and corresponding `answers` arrays. For marked practice assessments use `[question, answerSpaceLines, marks]` items, an overall `marks` field, and matching marks in each answer. Check every generated page for overflow and verify the answer guidance before publishing.

To add an existing approved PDF pack, place the pupil and answer files in `resources/pdfs/` using simple filenames, then add a catalogue entry with the same metadata and `pupilPdf`, `answerPdf`, `pupilPages`, and `answerPages` fields. These files will be publicly accessible: do not upload pupil work, personal information, or copyrighted material without permission. Preview and download both files on desktop and mobile before sharing. Increase the `resources-data.js` cache version in `index.html` whenever the catalogue changes.

The expanded collection includes original topic worksheets, compiled revision workbooks and marked parent-administered practice assessments. These are independent revision and support resources, not official Cambridge assessments or a complete curriculum. Workbooks combine the topic worksheets; the individual worksheet pages are intentionally repeated.

### Enhanced printable collection

The resource catalogue now uses optional page-level `diagram` and `pathway` keys; `resources-diagrams.js` draws original monochrome teaching models. A fourth item field can specify `grid`, `drawing`, `investigation`, `carroll` or `venn` answer areas (use 0 for marks on unmarked activities). Resource metadata supports `objective`, `equipment`, `parentTip`, `featured` and ISO `updated` dates. The three practice assessments total 30 marks each. Workbooks reuse the enhanced topic pages and include an organiser, mixed mini-check and reflection. Long previews show the first four pages; download includes every page. PDF font selection depends on the device. Verify all pages on real browsers and print samples before classroom use.
