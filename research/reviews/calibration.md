# When should labels arrive together?

**12 December 2026** · A second test of the [Checkout advice](checkout.md) on a different subject. A speaker wants a lab audience to compare failure rates and remember that there was no control group. We used illustrative counts and held the design, final poses and 900 ms durations constant. The positions group failures for counting. They imply no pairing between runs.

**Grouped reveal.** At 450 ms, the dots, “4 of 40” and “10%” share the same emphasis.

![Two grouped reveals sampled at five times](grouped.png)

**Individual delays.** At 450 ms, the dots are visible while the count is faint and the percentage is absent.

![Two staggered reveals sampled at five times](staggered.png)

**Decision.** Keep the row together for a spoken comparison. The presenter can point to the twenty percentage point drop as a single result. Separate the interpretation into its own cue. With no control group we cannot attribute the change to calibration. If the speaker wants the audience to calculate the rate first, reveal the answer on a later click so the speaker controls the pause.

This is a design judgment based on sampled frames. To test it with listeners, ask them to name both denominators, the change in percentage points and one alternative explanation. We have not run that audience test.

## Reproduce

~~~sh
npm run build
npm run review -- Calibration.html proof/lab-a grouped
npm run review -- Calibration.html proof/lab-b staggered
~~~

In Calibration.html, press Home and 1, then advance. Repeat from Home with 2. The [story](../../examples/calibration.json) lists both modes. The [second renderer](../../examples/modes/staggered.js) reuses [the first](../../examples/modes/grouped.js) with one timing option. This keeps the comparison easy to extend.
