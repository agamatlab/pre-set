# pre-set

Build and rehearse animated presentations offline with **Stillpoint Studio**. Each click moves time to the next resting frame. You set the pace and can go backward at any point.

Watch the curve shorten to its last point. That point becomes the card from the opening scene.

![The cost curve retracts into its endpoint, which widens into a blue payment card](docs/previews/finale.gif)

<details>
<summary>How six bars become a payment card</summary>

Two targets give way to a day of transactions. The gaps close as the corners round, then a receipt reveals the reporting delay.

![Two percentage dials give way to six bars, a card and a receipt](docs/previews/checkout.gif)

[Read the transition decisions](research/reviews/checkout.md)
</details>

<details>
<summary>Can you follow the gold bar?</summary>

Keep track of the second bar as the highlight disappears. Which slice does it become?

![An illustrated eye reveals a bar chart that transforms into a ring chart](docs/previews/tracking.gif)

[Read the experiment notes](research/Paper-notes.md)
</details>

<details>
<summary>How a waveform shows elapsed time</summary>

The waveform inside the record becomes a measure of how much of Side A has played.

![A waveform inside a record unfolds into a time indicator for the first track](docs/previews/music.gif)

[Compare the five visual treatments](Proof.png)
</details>

## Try a transition

Run `npm run deck -- examples/join.json Join.html --audience` and open `Join.html`. Advance to see individual inspection checks form one pass. Reverse halfway with the left arrow. [Change the tile count](examples/join.json) or [inspect the SVG](examples/modes/join.js).

## Open Studio

After a fresh checkout, run `npm run build` with Node.js 20 or newer to generate the offline HTML files. Open them from disk. The [contributor guide](CONTRIBUTING.md) covers installation, verification and video export.

Open `Stillpoint.html` for Studio, `Research.html` for the academic example or `Side-A.html` for the music study.

- [See all twelve cues](Research.png)
- [Compare 25 frames](Proof.png)
- [Read the design research](research/README.md)

Use a desktop browser. Studio opens with a paper discussion. Choose **New** to start a blank talk of the current kind. The Examples menu switches between the research talk and a separate music study. Add a cue for each speaking beat. Write a short headline, optional caption, percentage and speaker notes. In the music study, try five treatments at the same position in the talk. The selected style applies to the entire presentation.

Choose a **Deck palette** before composing the first frame. **Title emphasis** can give the last word of a short title a distinct weight. See the [typography study](research/typography.md) and [before-and-after frames](research/Comparison.png).

## A complete talk

[Fraud at checkout](checkout/README.md) follows one payment through a decision, a comparison and a trade-off. See [all fifteen frames](checkout/Overview.png), [the transition study](checkout/Sequence.png) and [what changed after rehearsal](research/reviews/checkout.md). The supplied aggregate snapshot makes the talk reproducible independently of the analysis project.

![Checkout presentation showing the artwork and results at each stop](checkout/Overview.png)

## Academic workflow

Choose a layout per cue. Write the claim, keep a visible source beside the evidence and reserve your argument for the speaking notes. For a quantitative comparison, choose **Comparison graph**. Paste a measure name and three series names, then a label and three values on each subsequent line. Separate fields with commas or tabs. Copy the cue twice. Set **Show** to baseline, comparison and alternatives in sequence. This keeps the scale steady until the final view enlarges the last two rows. The data on each copy is independent. Check all copies after an edit. For a figure, add an image, copy the cue and adjust the zoom or light on the copy. Use Speaker view on a separate display for notes and the next cue. [Read the example notes](research/Paper-notes.md).

The **Illustrated experiment** layout includes the eye, chart transformation, pixel ruler, participant and alternate trajectories. For a different subject, see the original invoice illustration in `research/Invoice.html` and [its editable SVG scene](examples/modes/invoice.js). This fictional example is a standalone player built from code.

Compare the same small lab result with two reveal timings in `Calibration.html`. Press 1 or 2 at the first cue, then advance. [Read the comparison](research/reviews/calibration.md).

## Music study

Use **Add image** to give a cue its own image. A matching transparent foreground moves at a different depth. The image takes priority over the built-in illustration or chart for that cue.

**Save project** downloads an editable JSON file. **Open** restores one. **Export HTML** downloads the self-contained player including all notes and pictures. Keep a saved project before closing the tab. Edits live in memory.

## Rehearse a question before showing the answer

Build the same two-slide inspection example for practice and projection.

~~~sh
npm run deck -- examples/inspection.json Practice.html --rehearse
npm run deck -- examples/inspection.json Inspection.html --audience
~~~

Open Practice.html. Press Space to gather the checks. Wait as long as you want, then press again to reveal the result. Use **S** to hide the script, **D** to switch between a dock and an overlay, and **X** to move it to the other side. The script is visible on the same screen. Share Inspection.html with the audience. [Author a pause](AUTHORING.md#pause-for-a-prediction) or [inspect the example](research/reviews/live-rehearsal.md).

## Present

| Key | Action |
| --- | --- |
| 1 to 5 | Switch music treatments in order from Cinematic to Editorial, Explanatory, Spatial and Hybrid |
| Space, → or click | Advance |
| ← or click the left fifth | Reverse |
| Shift + ← or Shift + → | Jump instantly to the previous or next complete slide |
| F / Home / End | Request fullscreen / First / Last |
| R | Replay the entrance or the last research transition |
| H | Toggle notes on the shared screen |
| M | Show controls |
| Esc | Close notes, exit fullscreen or return to Studio |

Use **Replay** in Studio to rehearse the entrance. In the music study, press **3** on the opening frame to see the waveform become a measuring line on advance. See the [motion study](research/motion.md).

In the music study, values show elapsed playing time. The explanatory opening is an illustration. The later grid uses one square per percentage point. Reduced motion skips transitions.

## Create with AI

Point your agent to [SKILL.md](SKILL.md). An example request follows.

> Use Stillpoint to turn my notes into a six-minute talk. Give me a Studio project, an offline HTML presentation and a proof sheet. Keep explanations in my notes and make the evidence visible. Flag any number you cannot verify.

The skill is local to this repository. The agent prepares content and code. The editor and presentations run offline without an AI service.

## Build and test

~~~sh
npm ci
npm run browser
npm test
npm run review -- checkout/index.html proof/first-review
~~~

To render the continuous silent Checkout reel, install FFmpeg with libx264 and run `npm run video:checkout`. For other projects, use `npm run video -- player.html reel.mp4`.

- [Author a talk](AUTHORING.md)
- [Extend the tools](CONTRIBUTING.md)
- [Evaluate feedback](research/reviews/README.md)
- [Review the evidence](research/evidence.md)
