# Keeping one object in view

**13 December 2026**

Can a viewer point to the same surface halfway through a transition? We tested the idea in two settings, a field of inspection checks and the starter clock. These are design judgments and rendering tests. Audience understanding and projector contrast still need a live rehearsal.

## What to keep

- **One visible surface.** Swapping a grid for a finished card after the tiles converge creates a second entrance. In [the inspection example](../../examples/modes/join.js), each check exposes part of one continuous gradient. The edges meet as the outside corners round. Only then does the pass mark draw. The last row is short. Extend the lower edges above its empty spaces so the count stays exact.
- **A quiet midpoint.** In [the starter](../../assets/starter.js) the old words clear behind an edge. The hand travels while the copy is hidden. The new label appears on the same baseline. An unchanging label should simply stay put.
- **Honest transitions.** A bar can carry a value into its legend when the measure stays the same. If observations become group averages, retire the marks and carry the group names instead. Give a new population its own label. A direct cut is clearer if the subjects have no connection.
- **Plain language.** The calibration heading now reads “Illustrative calibration data”. This is a house style choice. Omit decorative separators everywhere, including notes, search results and accessible names. Keep essential units and mathematical meaning.

## What to retest

A tight grid can shimmer during a fast pan. Close fine gaps before the fastest part of the move. Compare at playback speed and at the actual display size. A sampled strip can miss a one-frame break.

~~~sh
npm run deck -- examples/join.json Join.html --audience
npm run review -- Join.html proof/inspection join
node scripts/check.cjs Join.html
npm run test:core
~~~

The browser test compares the last clipped frame against the same face without its clip at 960 and 1600 pixels wide. The first version left a small edge difference at 960 pixels. Extending the clip on all sides brought it within the eight-level per-channel tolerance. Repeat the test after changing the geometry. Check the halfway pose, reverse across the join, jump in both directions and try reduced motion. Ask a new viewer what the individual checks and the final pass stand for.
