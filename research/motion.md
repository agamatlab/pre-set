# What is the audience following?

[Inspect twelve moments in the opening](Motion.png). In the player, press **3** for Explanatory, **Home** to return to its first cue, and **R** to replay the entrance. Advance once and reverse halfway through.

## The problem

The first pass moved the title, ring and grid together. A viewer had no clear priority. The revision gives the eye one continuous path. The nine center strokes become the line under the next number. The speaker chooses when that move begins.

## Choreography

| Moment | Focus | What changes |
| --- | --- | --- |
| Entrance, 1.08 seconds | The center of the ring | Only the center bars rise. The surrounding ring stays fixed. The sound wave is an illustration. |
| First pause | The track title | All movement settles. No audio or repeating animation is playing. |
| First advance | The nine strokes | They rise, turn and extend into a rule above the grid. Each stroke stays visible. The title has already settled. The grid fades in fully assembled after the line arrives. |
| Next result | The grid boundary | Only the changing portion fills or empties. The label reports measured endpoints. |
| Return | The same marks | A reverse gesture retraces the path, including mid-transition. |

## How to adapt it

- Identify the subject before choosing a transition. Sketch the starting pose, the halfway pose and the final pose. If the subject disappears halfway, keep a physical feature, baseline or moving edge visible. [Material Design’s choreography guide](https://m1.material.io/motion/choreography.html) gives useful examples of shared focal elements.
- Give scale a reason. A camera push can draw attention to a material detail. A pullback can reveal the surrounding system. [Apple’s transition walkthrough](https://developer.apple.com/videos/play/wwdc2024/10145/) shows how a continuous zoom connects positions and how interaction can interrupt a transition.
- Separate difficult operations in time. [Heer and Robertson’s chart transition research](https://idl.uw.edu/papers/animated-transitions) contrasts direct and staged changes. Here the title settles first, the waveform travels, then the value resolves. Decorative elements should never imply measurements.
- Hold the text in place. When the claim changes, change the words before moving the evidence. For layered photos, hold the old photograph beneath the new one until the new layer covers the frame.
- Hold the grain, lighting and palette steady during an explanation. If a flourish competes with the speaker, remove it. Honor reduced motion by showing the intended resting frame immediately.

## When many marks become one object

The [inspection study](reviews/continuity.md) joins an incomplete grid into one pass. Use the original outlines to clip a single painted surface. Close narrow seams before moving the camera quickly. Start rounding the perimeter while the gaps close and let details appear after the surface is continuous. Reverse by evaluating the same geometry at the earlier time.

Keep a single focus through the exit. Let a curve shorten along its own path to a real endpoint while its axes clear locally. Move only the shared label when the units change. Use a finite waiting indicator while work is pending and settle it on a result. Reserve fades for cases where direct continuity, cropping or a clean cut would obscure the meaning.

## Verification

Run `node scripts/check-motion.cjs` to check the opening, replay, interrupted reversal, waveform path continuity, idle hold, reduced motion and image overlap. The 101 samples verify path geometry. They cannot establish what a viewer actually followed. Rehearse with someone who has never seen the story and ask what they watched during the change.
