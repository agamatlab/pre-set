# Checkout rehearsal decisions

**12 December 2026**

Fifteen speaking stops. The question is how much fraud a policy flagged before it exceeded an interruption budget. This is a presentation design study using a [frozen aggregate snapshot](../../checkout/results.json). Any future claim about the analysis needs fresh verification.

- [Overview](../../checkout/Overview.png)
- [Fine-grained frames](../../checkout/Sequence.png)
- [Scene](../../checkout/modes/research.js)
- [Narration](../../checkout/talk.json)
- [Data limitations](../../checkout/README.md)

Reproduce the review with `npm run build`, then `npm run review -- checkout/index.html proof/checkout-review`. Row numbers below refer to the resulting strips. Inspect the loops in the actual player too. The observations combine the speaker’s feedback, frame inspection and scripted Chromium checks. We have no audience comprehension scores or projector observations.

## From a gallery to a talk

| Feedback and experiment | Judgment | What should transfer |
| --- | --- | --- |
| Five treatments made a good comparison but the speaker still had no argument to deliver. | **Keep as studies.** Give a real presentation a question, a decision, evidence, an exception and a consequence. | Compare styles on identical content. Choose one coherent direction to deliver. |
| Sparse text with no visual evidence felt empty. A table forced the audience to calculate the difference. | **Adapt minimalism.** Draw the terminal, a worked receipt, the score paths, aligned bars, a countable grid and a cost curve. | Remove narration while keeping explanatory detail. Use a table for exact lookup. |
| Typography felt flat. Symbol glyphs, slash-separated labels and a default turquoise accent looked unrelated to the subject. | **Keep the critique.** Here DM Sans moves from medium labels to bold claims. Draw icons as paths. Use ink #121d37, paper #f8faff, blue #244ad8 and rust #b04728. | Select roles before illustration. Change the actual colors for a different subject. Reinforce color with position, shape and words. |
| “Decision to outcome” sounded like an internal outline. The timeline repeated the explanation. | **Drop the scaffolding.** “The report comes later” and a receipt at 10:00 and 12:00 make the assumed delay concrete. | Say the headline aloud. Keep assumptions visible. Put the spoken bridge in the script. |
| First the audio symbol appeared abruptly. Then everything moved at once. | **Adapt both requests.** In the music example, a short waveform entrance anticipates the measure. Background and secondary labels can wait. | Animate the meaning-bearing region. Let light or a camera shift perform the reveal while the subject stays still. |
| Replacing every fade with a resize made every element fight for attention. | **Drop as a rule.** The tracked object needs continuity. Keep stable labels fixed. For a replacement, try the [clipped label and surface join](continuity.md). | Judge the exit and entrance as one move. Ask which object the viewer expects to find again. |
| The footer became thick, full of names and repeatedly drew attention away from the chart. | **Keep the quieter revision.** Five evenly spaced path icons, fine gray rails, a discreet number ring and a jump dialog. Weight progress within each chapter by planned speech. | Use [optional navigation](../../assets/navigation.js) when discussion needs reference points. Test whether subdued controls remain discoverable. |

## Walk the animation

### Opening and moves to cue 5 (strip 1)

- **Opening and 1→2, keep.** The front card survives. The two behind it leave upward through the frame. A finite loading arc shows the pending check and resolves into a check mark. An elaborate transformation of the terminal lines into plastic looked clever but explained nothing. A continuing spinner at rest would suggest the decision is still pending.
- **2→3, keep with a test.** A light pass retires the reader and reveals the ticks of the targets. The two dials have separate denominators. Ask which target constrains missed fraud and which constrains customer friction. If people switch them, isolate the two questions in separate cues.
- **3→4, adapt.** Let the rings retreat toward center. Begin the volume plot there. Every percentage tick cannot truthfully turn into an individual payment. The midpoint is intentionally compact. Check at speed that the viewer still finds the center as six four-hour groups emerge.
- **4→5, keep.** Narrow stripe gaps close first, then six groups meet. Start rounding the outside corners while the edges are still approaching one another. Use one opaque blue face before chip, engraving and receipt. Rounding only after the join created a mechanical pause. Check subpixel seams and reverse around positions 3.32–3.54. This is a visual return to an example payment, never a claim that the whole population is one transaction.

### Moves to cues 6–10 (strip 2)

- **5→6, keep.** Retract the receipt. Keep the card visible while paths lead to the scores and then the decisions. Draw a path where it conveys routing. Remove unexplained dashed connectors. Reserve the dashed rust rule later for an identified limit.
- **6→7, retest on a projector.** The six score nodes converge on the axis. At the midpoint the nodes and axis are very pale. Look for a lost focal point before adding another effect. A slightly earlier, stronger axis is the first variant to try.
- **7→8, keep.** Hold the common baseline and the original row still. The new policy removes 274 legitimate interruptions while the fraud count stays 142. A moving baseline would obscure the comparison.
- **8→9 and 9→10, keep with a caveat.** Each additional row exposes a trade. Bar length means legitimate interruptions. The separate number means frauds flagged. “Two more” compares with the original baseline. If a viewer interprets it as a step from the preceding row, emphasize the baseline or change the wording.

### Moves to cues 11–15 (strip 3)

- **10→11, adapt.** Rotating a dashed limit line swept it through the labels. Retract rows, contract the 1,119 limit into a point, then extend the 1% reference. Explain the whole-replay limit and the newly displayed period rates. The first period exceeds that reference. The formal target applies to the aggregate.
- **11→12, keep the break.** Bring the bars back to their baseline. Introduce a new population of 156 frauds. Each card counts one case. Mark the 12 misses with crosses as well as color. The ordering is illustrative. Avoid implying that periods turn into frauds.
- **12→13, retest the explanation.** The observed 144 locates a tick on the horizontal axis. Only the count carries across. The new curve is a retrospective seven-score bound with different assumptions. Do not put the deployed-looking policy on this curve. Ask listeners whether 149 was observed or hypothetical.
- **13→14, keep.** Pause at the affordable point, 149. A new click traces the remaining cost to 3,047 interruptions at 155 flags. Hold the coordinate system still and omit a paragraph of rule names. The speaker explains the assumptions.
- **14→15, keep the correction.** Let axes and labels recede in place. Shorten the curve from the left toward its last point. Shrinking the entire plot into that point distorts the scale. Fading out the point and fading in a card breaks attention. Keep one solid surface, shift rust to blue, widen it into a rounded card, add the details and finally fan out the others. Return to the opening object and state the shortfall.

## Delivery and open questions

Live timing and film timing solve different tasks. Keep speaker-controlled rests, rapid reversal and reference links for discussion. A silent motion reel uses the entrance and all programmed moves back to back with one final frame. There is no one-minute cap. Keep a speaker build and a separate distribution build. Verify the latter as an offline file and check the actual public URL separately if publication is requested.

The next worthwhile rehearsal is a comparison of the current 6→7 axis against the stronger-axis variant, with identical narration and timing. Ask where attention went at the midpoint. For 12→13, ask what changed in the analysis. A mistaken answer there calls for a clearer qualifier before additional choreography.

### Regression found during the lab trial

The original browser check only asked whether H opened a panel. The trial suggested checking its text at every audience cue. That exposed two elements sharing the ID legend in Checkout, one in the matrix and one in the player. The matrix now owns matrixLegend. The [browser check](../../scripts/check.cjs) rejects duplicate IDs and verifies the public title and panel heading. Keep component IDs distinct across the whole player even when queries are scoped to a particular SVG.
