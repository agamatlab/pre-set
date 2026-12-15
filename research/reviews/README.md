# Learning from a rehearsal

- [Let the speaker decide when to answer](live-rehearsal.md) compares an automatic result with a manual reveal, instant jumps and separate scripts.
- [Offering a layout alternative](layout-options.md) covers when to preserve an approved design and how to compare a revision.
- [Keeping one object in view](continuity.md) tests a partial grid, a clock and the copy around them.
- [Checkout with fifteen cues](checkout.md) records how the design changed, the evidence for those decisions and what to try next.
- [Calibration](calibration.md) isolates the timing of labels in a second subject.
- [Evidence and limits](../evidence.md) distinguishes published results from hypotheses.

## Run a review

Start with a concrete question. For example, “As the plot becomes a card, can I still point at the last value?” Write down an answer that would cause you to change the design. Capture the old player before rebuilding it.

From the repo root, run the following on trusted players, once per variant. Pick a new folder each time. Pass a mode name last to compare treatments of the same cue.

~~~sh
npm run review -- checkout/index.html proof/before
# Edit source and rebuild
npm run review -- checkout/index.html proof/after
~~~

Each folder has a Markdown worksheet, player fingerprint and numbered strips. Each manual step has its own row. The five samples per row help find competing focal points, early exits, collisions and changes of denominator. They can miss a flash between samples. Watch the live player at speed, reverse halfway, interrupt and advance again. Check a still and reduced motion. Ask a viewer where they looked and what changed without naming the intended focus. If no viewer is available, label the result a design judgment. Never infer comprehension from a passing browser test.

## What counts as better?

| Question | Evidence to seek | Failure worth changing |
| --- | --- | --- |
| Can someone follow the claim? | A viewer can restate the comparison, unit and limitation. | A smaller population looks like a better result. |
| Is the focus clear? | Pause halfway. Point to a single intended region. | The outgoing headline competes with incoming marks. |
| Does the movement explain anything? | Describe what would be lost if cut. | A flourish suggests a connection the data cannot support. |
| Does the frame support speech? | Read the claim at audience distance while hearing the sentence. | Repeated narration, tiny sources or ambiguous colors. |
| Does it survive live use? | Back, jump, interrupt, replay, no motion, offline and the actual display. | A stale label, wrong cue, invisible focus or leaking notes. |

Keep a change that solves the problem without introducing a larger one. Adapt a useful intention with a poor mechanism. Drop a contradicted idea and explain what replaces it. Retest plausible changes without adequate evidence. Follow explicit aesthetic choices for the requested talk and preserve dissenting evidence. A single preference can inform that deck. Promote a shared default when the rationale survives another context or has sound support. Keep exceptions easy to find.

## Short durable record

Copy this once per meaningful decision or group related revisions. Keep identifying details out of the shared record.

~~~md
## Topic and affected cues

**YYYY-MM-DD**
- Audience task and constraint
- Feedback, approved behavior and alternative tried
- Observation and evidence, including anything untested
- Verdict and reason, with a counterexample or condition to revisit
- Scope, changed artifact, regression check and next comparison
~~~

Link a committed example or a reproducible command. Working proof folders are ignored. For a negative result, save enough of the attempted mechanism to prevent repeating the mistake. Review old advice when new evidence conflicts.
