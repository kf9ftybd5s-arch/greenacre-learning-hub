# Premium print templates — stage 2.2

All five profiles are defined in `RESOURCE_PRINT_TEMPLATES` in resources.js. Existing data, answer numbering, page counts, print previews and download routes are preserved. The A4 renderer is shared to keep branding, assessment rules and pagination consistent; subject profiles control the learning presentation.

| Subject | Identity | Distinctive print treatment |
|---|---|---|
| Maths | Maths Lab | Square numbered markers, model captions, optional grid working area for longer calculation prompts. |
| English | Read & Write | Underlined question markers, reading panels, slightly wider-spaced answer lines and text-support captions. |
| Science | Science Explorers | Circular markers, scientific-model captions, existing investigation and results-table layouts. |
| Phonics | Sound Studio | Larger activity text, wider line spacing and sound/word-model captions. |
| EAL | Word Studio | Larger activity text, circular markers, picture/word-support captions and wider lines. |

Assessments retain the neutral instructions, existing marks and response types. No new hints are introduced. Colour is secondary to text labels and shape markers; pages are designed to remain readable in grayscale. Actual font fallback varies by device. The layout retries at a reduced density when necessary and throws if a page cannot fit rather than silently clipping. Reflections must fit rather than being silently dropped.

## Verification

1090 simulated page layout checks passed with the existing diagram renderer and a conservative text-width estimate. 1 pages used compact density (minimum 0.95). Browser/physical-print inspection is still required. The test suite should be run with Node from the repository root: `node tests/resources.cjs`.

## Next stage

Migrate individual content with richer worked examples, learning-specific illustrations and appropriate response formats; use this template foundation without expanding pack count merely to increase totals.
