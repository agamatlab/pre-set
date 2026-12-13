# Typography for Side A

- [Compare the original and revised frames](Comparison.png)
- [See the full sequence](../Proof.png)

## Make a label readable in one glance

Never use middle dots. If two fragments belong together, write one phrase such as “Illustrative calibration data”. If the reader needs to scan them separately, align them in distinct columns or put the secondary detail on a new line. Remove anything the speaker can cover without weakening the figure. Preserve units, populations and source credit.

Read every label aloud. Check the browser tab, tooltips, accessible names, presenter cues, searchable appendix and exported handouts as well as the stage. Review imported labels before display. Keep raw records intact.

## Diagnosis

The record had a material, a light source and a point of view. The labels could have belonged to any presentation. In the original Cinematic opening, the 120 px regular Georgia title inherited a generic layout. The caption was always 38 px, regardless of its role. A slide count, a track number and a time range each asked the audience to interpret what a number meant. Menlo counters and slash separators made that worse. Three modes introduced unrelated cyan, green and blue accents.

## Begin with the subject

For this imaginary record, use the label to choose the colors before drawing the type. Vinyl black (#181311) and sleeve ivory (#FFF2D9) trade places on paper and in the dark. Amber (#FFB76C) highlights the italic word in the dark. Brick (#A02D18) serves that purpose on ivory. Vermilion (#F25530) marks the short rule and record label. A softer brown (#39211D) gives the lighting depth.

The alternative Nocturne and Newsprint directions demonstrate a cooler performance and a restrained print treatment. These are presets. For a new subject, extract one appropriate reference, document the roles in assets/direction.js and check the entire sequence in that palette before adding decoration.

## Make the words carry the design

[The designers of Fraunces](https://github.com/undercasetype/Fraunces) describe independent control over optical size, weight, softness and alternate forms. This demo uses an optical size of 106, low softness and the more conventional letterforms. Both upright and italic fonts are embedded. [DM Sans](https://github.com/googlefonts/dm-fonts) carries the smaller labels and the interface. The font files come from Fontsource, with their SIL Open Font Licenses included in assets/fonts and in the generated HTML.

| Decision | What to inspect |
| --- | --- |
| Make the opening a wordmark | The 1600 × 900 stage gives the opening approximately 210 px and the track names 178 px before fitting. Check the whole word against the record at thumbnail size. |
| Vary weight with intent | The cinematic title pairs a 665 upright with a 400 italic. In the analytical treatment, the same distinction is made with two sans weights. Choose even weight for a phrase whose last word deserves no special stress. |
| Give each line a job | The opening gives the duration. A track has a title and an ordinal. The notes carry the timing detail. Keep a denominator visible where a number could otherwise be ambiguous. |
| Keep space around the glyphs | Place short labels above the name, independently of the title's tracking. Fit with the loaded fonts and inspect ascenders, descenders, accents and the final line. |
| Use actual icons | Draw interface controls in SVG. Keep text editable and use the real italic face. Avoid using special text characters to simulate buttons. |

[Apple’s typography guidance](https://developer.apple.com/design/human-interface-guidelines/typography) informed the hierarchy and scale checks. The exact sizes, colors and weights above are choices for this talk.

## Checks and limits

Run `node scripts/check-type.cjs` after rebuilding. The Chrome check covers the embedded faces, saved design fields and 90 combinations of style, palette and test text. It checks fit, not taste. Rehearse the visual hierarchy on the target screen. The bundled subsets cover Latin and extended Latin. Other writing systems rely on device fonts and deserve a separate type pass.
