# What the research supports

These notes connect evidence to choices a presenter can actually test. The Checkout examples are design judgments. The studies did not evaluate this deck.

## Preserve a relationship the viewer can explain

[Heer and Robertson, 2007](https://idl.cs.washington.edu/files/2007-AnimatedTransitions-InfoVis.pdf) studied animated changes between statistical graphics. Designed transitions helped with some graphical perception tasks. Their examples separate changes of encoding, scale and view. A smooth path can also make a misleading correspondence persuasive.

In Checkout, slides 7–10 keep the axis stable while adding policies. At 10→11 a count limit and a rate limit refer to related quantities, so a single point carries attention across the change of axes. Show the new unit before asking for a comparison. At 11→12 the population changes. End the bars, name the new denominator and introduce a fresh matrix. Ask a viewer what each mark counted on either side.

## Staging has a purpose. Staggering has a cost.

[Chevalier, Dragicevic and Franconeri, 2014](https://vis.cs.ucdavis.edu/vis2014papers/TVCG/papers/2241_20tvcg12-chevalier-2346424.pdf) tested how staggered starts affect visual tracking. They found little general benefit in their tasks. Spreading movement over time can reduce crowding while making trajectories less predictable. Their task differs from listening to a speaker.

Separate conceptual operations such as changing the scale and revealing a new observation. Let the edges of a single card round while its seams close. Avoid giving every label an independent delay by default. Compare two versions at equal total duration. Ask which item a viewer lost. Try reducing travel and clutter before adding delays.

## Test what people learn

[Garner and Alley, 2013](https://writing.engr.psu.edu/ae_comprehension.pdf) compared engineering presentations with 110 students. The redesigned slides combined six multimedia principles. Students showed stronger comprehension in written explanations, fewer misconceptions and lower reported cognitive load. The comparison does not isolate a typeface, a word limit or animation.

For a result, use a claim and visual evidence. For a prediction, a question can be stronger. Let a listener explain the comparison from a still. Ask whether they remember the population, the unit and the strongest caveat. Keep any context needed for an honest reading, even if a shorter headline looks cleaner.

## Motion and control

[Apple’s motion guidance](https://developer.apple.com/design/human-interface-guidelines/motion) connects movement to feedback and control. [W3C’s explanation of WCAG 2.3.3](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions) covers disabling nonessential interaction-triggered animation at Level AAA. These are design and accessibility guidelines. They do not prescribe a duration or certify this player.

Test a finite loading arc when a payment is pending. Ensure the resting decision still makes sense after an instant jump. In the HTML player, respect reduced motion, including changes during playback. A rendered movie has fixed motion. Provide a still or the controllable player as an alternative when appropriate.
