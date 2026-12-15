# Authoring a talk

Use Node 20 or later. Building and presenting need no third-party packages. Start in this repository and choose a new folder.

```sh
node scripts/new.mjs ../my-talk
node scripts/build.mjs ../my-talk/story.json ../my-talk/talk.html
```

The starter is a complete three-beat time example. Edit the source files and rebuild. Keep original data and any extraction script beside the story. Only share the generated file when its content is appropriate for the audience.

## Direction

Choose the palette and type hierarchy first. In Studio JSON, data.palette takes vinyl, nocturne or print. Set data.emphasis to last to stress the final word of titles up to 40 characters. Use plain for an even weight. A label of 24 characters or fewer gets the compact treatment. See [the typography study](research/typography.md). Run the Studio build after changing the palette definitions, fonts or type styles.

## The story

| JSON field | Meaning |
| --- | --- |
| data | Subject-specific object with a title. Pass through only the values needed to draw each frame. |
| notes | One speaking cue per stop. H displays this on the same screen. |
| durations | Positive milliseconds between adjacent stops. The number of durations is one less than the number of notes. |
| modes | Ordered names of renderers. The first nine have keyboard shortcuts. |
| start | Optional opening treatment. The third build argument overrides it. |
| source | Source description, population, date or evaluation split and caveats. |
| images | Optional map from names to local PNG, JPEG, WebP or AVIF paths relative to the JSON. The builder embeds them as data URLs in data.images. |

Use a trusted local project. A renderer contains executable JavaScript. A build embeds the story data, notes, all listed pictures and all listed renderer code into one HTML file. Do not bundle source rows, private notes or unneeded assets.

## The rendering contract

A mode named `feature` lives in `modes/feature.js` beside the JSON. A project-local file wins over a packaged one. Each module registers a factory. The player mounts it on a 1600 × 900 stage. The factory builds once and returns a function accepting a fractional checkpoint index. This tiny example works with the starter JSON.

```js
register('feature', (root, data) => {
  root.style.cssText = 'background:#071d26;color:ivory;display:grid;place-items:center;font-size:128px'
  const line = document.createElement('div')
  root.append(line)
  return p => {
    const k = Math.round(p)
    line.textContent = data.cues[k].headline
    const cover = 100 * smooth(Math.abs(p - k) / 0.4)
    const edge = p > k ? cover + '% 0 0' : '0 0 ' + cover + '%'
    line.style.clipPath = 'inset(' + edge + ' 0)'
  }
})
```

The player calls `render(p, entry)`. The optional entrance progress runs from 0 to 1 on initial presentation and on a style change. Default it to 1 for direct rendering. Use it for one brief focal movement. Keep all movement between speaking stops a pure function of p so the speaker can reverse immediately. See the [motion study](research/motion.md).

A renderer must tolerate direct seeks, fast input, reversal and revisiting a stop. Compute every transform from p. Use deterministic seeds for generated artwork. Keep selectors under the root, prefix SVG IDs, and avoid timers and document listeners. Keep a stable object in view when labels change.

## Reusable techniques

| Task | Implementation |
| --- | --- |
| Place a camera above independent 2D layers | `cinematicCamera([[back,-400],[subject,0],[front,300]],x,y,z)` in assets/motion.js. Use absolutely positioned stage-sized planes. Keep depth + z below the focal distance. Set pictures from data.images, extend edges, and move captions separately. |
| Emphasize a word | `headline(title,element,maxWidth)` in assets/motion.js splits the final word into an em element. Use a shrink-to-fit container. |
| Reveal a measured share | Adapt `percentGrid` in modes/explanatory.js with its SVG helpers. Keep denominators stable. A partial square represents a fractional percentage point. |
| Move between two details | Assign an SVG group's transform from `spatialCamera(from,to,t,wide)`. Poses are world x, y and positive magnification. The optional fourth argument sets a midpoint pose. |
| Compose sources | `mount(root,'cinematic',data)` returns a root and render function. Inspect modes/hybrid.js for how to drive a plate and a new foreground from one playhead. Include the source mode in the build. |

## Research talks

Start from examples/tracking.json. Use research as the sole mode and the start value. A cue can use claim, finding, compare, optics, rows, figure or track as its layout. All have a headline, caption, visible citation and numeric value. A value of zero is fine when a layout does not use a percentage.

- **Compare** draws a horizontal comparison chart. The series field contains newline-separated records. The header names the measure with units and three series. Each of one to eight data rows has a short category and three nonnegative numbers, separated by commas. For identical data on adjacent cues, phase 0 draws the baseline, phase 1 adds the second series and phase 2 compares the second and third for the last two rows on an enlarged scale. Use a custom plot when the last two categories would give a misleading selection. The paper demo carries source-specific whiskers and diagram keys that are removed when its data changes.
- **Optics** illustrates the tracking experiment. Shots 0 through 4 take the chart in the eye through the exercise and a magnified distance. Shot 5 shows the participant, 7 and 8 compare screen paths and 6 returns to the eye. Set emphasisWords to 2 to italicize a closing phrase. The drawing code is in assets/science.js.
- **Rows** accepts up to three pairs of label and evidence. Duplicate the cue with identical rows and set focus to a one-based row number to dim the other rows. Zero shows all.
- **Figure** uses the cue image. Copy the cue and set zoom between 1 and 2.8, focusX and focusY between 0 and 100, and spot to true for a vignette. Change framing and light in separate steps. Check axis labels and color scales after every move.
- **Track** is a specific teaching exercise. Steps 0 through 3 orient the viewer, mark one target, move it and reveal it. The source paper used a more difficult task.
- **Claim** and **finding** are full-stage layouts for a sentence or a short result. Give a number a unit and a comparison in its caption.

## Studio projects

For the five built-in modes, start with [Side A](examples/side-a.json). A project has one title, a source string, the five mode names, a starting mode and one note per cue. Use between 100 and 8000 milliseconds per transition in Studio. Each cue has a short headline, a caption, and a percentage value from 0 through 100. The explanatory opening is a title. Later cues show their percentages. The spatial style traces their values as arcs. For the fictional album, the percentage is cumulative time divided by twenty minutes.

An optional image data URL on a cue replaces the default artwork with a full-frame image. Supply a matching transparent foreground on top for parallax. Keep both images aligned at 16:9 and allow room on each edge for camera travel. Studio embeds these images in both the JSON and the presentation HTML. Keep each asset small. Preprocess sensitive metadata before distributing the files.

To change the built-in treatments, edit modes and rebuild with `node scripts/studio.mjs`. This regenerates Research.html, Side-A.html, research/Invoice.html and Stillpoint.html from the sample and the project sources. The CLI also supports bespoke renderers. Such projects can have a different data schema and are edited in code.

## Rehearsal

With Playwright and its Chromium binary available, run `node scripts/check.cjs Side-A.html proof`. Set CHROME=1 to use installed Chrome. This checks each mode, navigation, reduced motion, interruptions, errors and remote requests. Inspect the exported PNGs and watch transitions at full speed. Check the smallest label on the actual projector and rehearse the pause before the result.

To assemble the comparison sheet from those snapshots, run `node scripts/sheet.cjs examples/side-a.json proof Proof.png`. Each row follows the configured mode order.

## Standalone player options

These options apply to CLI builds. Keep them beside notes in the story. Studio project editing has a separate schema.

| Field | Default | Use |
| --- | --- | --- |
| cueTitles | Cue 1, Cue 2, … in audience output and movies | One short public title per stop. Never put private directions here. |
| entranceMs | 1080, zero for hybrid | Set to zero for a renderer with no opening movement. This removes the opening interval from the video. |
| replay | Existing behavior per mode | Set to transition to replay the preceding move with R or entrance to replay the entry parameter. With no entrance, R uses the preceding move. |

Open a built player at `#slide-4` to start at the fourth stop, or `#explanatory` for a named treatment that the story bundles. An optional third positional argument to the builder selects the opening mode. Add `--audience` to replace notes with cueTitles or numbered fallbacks. A movie and a review take the built player and an optional mode name. Movie chapters use cueTitles or numbered fallbacks. The opening chapter is omitted if there is no opening interval and the first move starts at frame zero.

### Pause for a prediction

A pause adds a presenter action inside an incoming transition. Put `pauses` alongside `notes` in a CLI story. The following excerpt uses the [inspection example](examples/inspection.json).

~~~json
{
  "pauses": [
    {
      "slide": 2,
      "at": 0.66,
      "title": "Inspection in progress",
      "note": "The checks are complete. Can we release the batch yet?"
    }
  ]
}
~~~

- `slide` counts from 1. Start at slide 2 or later. `at` is a fraction strictly between zero and one. List pauses in playback order. Several can belong to the same slide. The renderer receives `p = slide - 2 + at`. Choose a legible pose in every treatment and keep the answer hidden at that position.
- The pause has a public `title` and private `note`. The ordinary slide note is spoken after the final reveal. Keep each prompt self-contained. A direct `#slide-2` link opens the complete slide. Press Left to step back to the question.
- Normal navigation follows every speaking position. R replays the current part. Shift with Left or Right jumps to a complete neighboring slide. Reduced motion preserves the steps without the travel. Direct seeks such as `go(1, true)` select the completed second slide.
- For a meaningful wait, `#screen[data-waiting]` matches only at a settled live pause with motion enabled. The [inspection renderer](examples/modes/join.js) pauses a CSS rotation on departure and closes the arc using the playhead. Keep ordinary comparisons still.
- `scripts/check.cjs` captures the pauses alongside the full slides. `scripts/sheet.cjs` includes them in order. Motion reviews split a transition at each press. Movie timing and chapter numbering still follow `durations` and `cueTitles`. Include actual measurement units and avoid holding the viewer on a half-drawn value.

### Practice and release

Build a private player with `--rehearse`. S hides or shows the script, D switches between the dock and overlay, and X changes sides. The dock stacks on narrow screens. Use the dock to check the whole slide. Use the overlay to practice reading at a larger stage size. Neither option hides the notes from someone sharing your screen.

Rebuild from the same source with `--audience` for the projector. The two flags are mutually exclusive. The audience build replaces slide notes with public titles and strips pause notes. Inspect every embedded data field, image and source separately. H shows the public title. Verify at least one private prompt and one final answer are absent from the HTML source. If a deck is already submitted, preserve that file and make any requested rehearsal changes in a separate copy.

### Reuse the chapter rail

In a local renderer, append a stage-sized SVG to root. Call this once after the SVG exists. Each chapter is a zero-based start, a keyboard-accessible label and a trusted SVG path centered at zero. Give the first chapter start zero, then use strictly increasing indices. Use a small number of chapters and leave space along the bottom and upper right. The current styling assumes a light ground.

~~~js
const drawNavigation = createNavigation(root, [
  [0, 'Question', 'M-10 -8h20v16h-20z'],
  [2, 'Result', 'M-12 0l8 8 16-18'],
], [10, 30, 20]);
// Inside the existing render(p, entry) function
drawNavigation(p);
~~~

Here the first advance fills one quarter of the first rail because the first cue accounts for 10 of its 40 planned seconds. The next advance completes that chapter and reaches the closing cue. The timeline measures the speech already delivered at each advance. It never drifts during a pause. The final rail completes on arrival. Omit weights for equal steps. Use one rail per stage. The helper reserves the IDs progress, pageDial, pageNo, arc, chapterN and elapsedN. See [Checkout’s renderer](checkout/modes/research.js) for the full integration.

### Design a handoff

For a working two-stop example, run `npm run deck -- examples/join.json Join.html --audience`. Edit count and columns in [the story](examples/join.json) and rebuild. Use at least one full row. [The SVG renderer](examples/modes/join.js) keeps one face under the original marks and closes the missing part of the last row without adding a mark. Follow [the review steps](research/reviews/continuity.md) to check the join.

Sketch five moments side by side. At the start, identify the outgoing object. At a quarter, retire details. At halfway, show a shape, position or light cue the eye can follow. At three quarters, reveal the new structure. At rest, include the evidence needed to speak. Adjust the timing freely. These are inspection points. The two ends need not move equally. For instance, a seam can close while the outside silhouette rounds.

~~~js
const u = p - 3;                       // between the fourth and fifth stops
const closeGaps = smooth(u / 0.35);
const roundEdges = smooth((u - 0.18) / 0.34);
const revealDetail = smooth((u - 0.52) / 0.31);
~~~

Use these values to set attributes from scratch each frame. Keep data coordinates stable during comparisons. When units change, explain the new scale before comparing values. Use [Checkout’s worked decisions](research/reviews/checkout.md) to choose when to break continuity. See [the contributor guide](CONTRIBUTING.md) for testing, review and export commands.
