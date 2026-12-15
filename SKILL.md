---
name: stillpoint
description: Create and revise speaker-led animated HTML presentations with reversible checkpoints, SVG diagrams, layered images, spatial camera moves, and minimal audience text. Use when a user wants a visual talk, an interactive data story, a continuous presentation video, a critique of transitions or typography, or several motion design directions to compare.
---

# Stillpoint

Treat the talk as a sequence of things the audience should notice. Keep the presenter's argument in notes. The audience sees the evidence, the question, or the image that makes the next sentence land.

## Start with an argument

For academic work, read [the academic guide](research/academic.md). Use examples/tracking.json as the editable Studio format for a research talk. Distinguish the audience exercise from the source results. Check the paper itself for every claim. Explain the baseline, measure and units. Include the main result, at least one consequential limitation and a question the evidence leaves open. Put a short source beside the figure and full details in the notes. Keep the complete original figure available for questions when supplied.

For a launch, consult [the product analysis](research/launch.md). Demonstrate a real task, identify what changed, support the benefit with a named comparison and close with the audience’s next action. Distinguish a vendor benchmark from independent evidence.

For character-led scenes, consult [illustration](research/illustration.md), [rigging](research/rigging.md) and [lighting](research/lighting.md) as needed. Keep these treatments optional.

## Draw the explanation

Choose the visual from the question. For a difference in magnitude, graph the measured values against the same baseline. For a mechanism, draw one worked example using the actual parts and show what changes. For a person or object, compose a scene from recognizable features of that particular subject. Use a table when the audience needs exact lookup. A number alone rarely explains a comparison.

For an original SVG sequence, sketch the key poses together. Preserve identities across the poses and draw the details revealed by a close-up. Tie the camera, geometry and light to one reversible playhead. Keep a diagram understandable at rest and give its audience a reason to watch the transition. See [the chart and trajectory examples](assets/science.js) and [the invoice example](examples/modes/invoice.js). Reuse their techniques with new subject matter. Review the results as both a contact sheet and a live performance.

## Plan the typography and palette first

Read [the typography study](research/typography.md) when creating a visual direction. Choose the palette from the subject or supplied brand before drawing. Assign stable roles for text, ground, emphasis and evidence. Carry them across modes. Keep turquoise out of the default treatment unless the subject or brand calls for it.

Choose a type family with real weights and italics. Use weight, scale and spacing to show what the speaker will stress. Compare the longest title and the shortest title against the illustration at projection size. Favor a short, natural phrase. Leave off redundant counters, slash-separated metadata and technical labels. Never use middle dots. Write natural phrases or align separate fields. Apply this to controls, notes, citations, templates and exports too. Preserve essential units and labels. Use SVG for interface icons. Review a contact sheet for type as carefully as for artwork.

## Choreograph attention

Read [the motion study](research/motion.md) for animated scenes. Name the object the audience should follow. Give it a resting pose and a path into the next idea only if that helps. Aim for one clear focal region at a time. Settle the label before moving the evidence. Try camera framing or light alone before moving the object. Design the exit and entrance together. Keep an edge, a shared surface or an axis in view. Try a crop or a change of framing before a fade. Reserve zoom for showing detail or context. Treat a dissolve as a last resort. See [the reversible join](research/reviews/continuity.md). Use rotation when it explains orientation or redirects the eye. Hold unimportant details still. Keep related objects visible through the midpoint. Check the entrance, midpoint, end, immediate reverse and reduced-motion behavior. At a speaking stop, let movement settle unless the user requests continuing motion.

## Direct the talk

1. Read the supplied material. Identify the audience, time, central claim, and the moment of discovery. Infer low-risk defaults. Preserve the source and any uncertainty. Distinguish measured results, illustrations, and proposals.
2. For each stop, specify the spoken cue, visual focus, what changes, what stays, and the source. Prefer a picture, a short question or a labeled figure. Keep units and denominators visible when they change meaning. Give the audience room to make a prediction. For technical talks, prepare the [speaker handoff and evidence appendix](research/academic.md#rehearse-the-evidence).
3. Choose a treatment from [the field notes](research/README.md). Read the corresponding report before drawing. If comparing treatments, align the stops across them. Choose a recurring subject specific to this story and give accent colors stable meanings. Adapt palette and rhythm to the speaker.
4. Use a separate presentation folder unless the user specifies a project. Run `node <skill>/scripts/new.mjs <new-folder>` for an editable example. Replace its illustrative clock, content and source with the actual story. Implement local renderers as described in [the authoring guide](AUTHORING.md). Reuse motion helpers and borrow specific techniques from the five example modules. For the five visual treatments in Studio, copy examples/side-a.json instead, preserving its schema and using the packaged mode names. The provided visual theme is a record sleeve. Use local pictures or custom artwork appropriate to the subject.
5. Run `node <skill>/scripts/build.mjs <folder>/story.json <folder>/talk.html`. Open the output locally. Inspect every stop and transitions in both directions, including an interruption, at the intended aspect ratio. Check readable type, unit changes, color contrast, camera edges, and reduced motion. Test calculations against the original figures and round only for display. For browser setup see [the contributor guide](CONTRIBUTING.md). Set `CHROME=1` for installed Chrome if the bundled shell is unavailable. With Playwright, run `node <skill>/scripts/check.cjs <folder>/talk.html <folder>/proof` as an additional check. To compare frames, run `node <skill>/scripts/sheet.cjs <folder>/story.json <folder>/proof <folder>/sheet.png`.
6. Deliver the self-contained HTML and editable source paths. Explain controls, illustrative choices, source limitations and any untested behavior. Notes are embedded and H displays them on the shared screen. Keep private material out of distributed HTML.

For a revision, preserve approved beats and change only the affected content or treatment. If the user asks for research or a comparison first, distinguish observations from your design judgments and link the original references.

When a speaker has an approved look and asks for a review, keep that version active. If a broader change seems worthwhile, show a small [optional layout study](research/reviews/layout-options.md). Explain what each version makes easier to see. Ask which changes to adopt before replacing the approved treatment, unless the speaker has already directed the change.

## Rehearse the decision

When the speaker needs the room to predict a result, use a [manual pause](AUTHORING.md#pause-for-a-prediction). Hold a finished question or first comparison. Reveal the answer on the next press. Assign a short script to each part, with no spoilers in the first public title. Keep the same slide number when the two parts form one answer. Reserve continuing movement for a pending action. Review the [inspection example](research/reviews/live-rehearsal.md) before adding a loop.

For a technical talk, check [the evidence transitions](research/academic.md#explain-a-change-in-the-numbers). Explain why the next method was tried. Use comparable percentages for the main result and give counts when the population or cost matters. Show a mechanism close up, then the comparison, then the cost if the room needs a second look. Preserve the source, constraints and limits when simplifying.

Build a separate practice file with `--rehearse` when the speaker wants a synchronized script. Try the dock and overlay on both sides. Verify normal forward and back, Shift with arrows for immediate jumps, replay from a pause, and reduced motion. The projector gets a separate `--audience` build. After submission, treat the deck as read-only. Put delivery edits in private notes or a separate rehearsal copy and verify the submitted file is unchanged.

## Revise and retain what worked

For every feedback session, use the [review procedure](research/reviews/README.md). Identify the communication problem and approved details before editing. Evaluate each proposed solution against the same question, audience and frames. Record what to keep, adapt, drop or retest and why in the project. Distinguish preference, measured behavior and hypothesis. Carry general lessons into shared references when in scope. Keep the installed skill read-only when authoring elsewhere.

Read the [Checkout decisions](research/reviews/checkout.md) for examples of designing an exit, a waiting state, a change of units, a quiet chapter rail and a graph becoming an object. A common focus can connect two different facts without implying that the marks represent the same records. Overlap related changes to a single shape. Give unrelated changes separate time. Let secondary labels recede in place. Compare [the two lab reveal timings](research/reviews/calibration.md) on identical evidence. Use [the evidence notes](research/evidence.md) when weighing a suggestion to animate more elements.

For distribution, build a second player with the trailing flag `--audience` and optional public `cueTitles`. Inspect all embedded data, sources and renderer code. Search the built HTML for a known private sentence and any private pause prompts. Verify H shows the public cue at every stop. Run `node <skill>/scripts/review.cjs <player.html> <new-proof-folder> [mode]` to inspect motion strips. For a continuous silent movie, run `node <skill>/scripts/video.cjs <player.html> <output.mp4> [mode]`. See [setup and extension points](CONTRIBUTING.md). Report the absolute paths and any remaining checks.
