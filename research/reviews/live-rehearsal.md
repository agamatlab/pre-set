# Let the speaker decide when to answer

**15 December 2026**

## Question and result on slide 2

The speaker wanted time to ask a question while a check was still pending. The original [inspection join](../../examples/join.json) already kept the grid and final pass on one surface. Its 1.6 second move included the answer. Slowing the entire move would still force the speaker to guess how long the audience needed.

**Keep the geometry. Add a pause for the decision.** In [the staged version](../../examples/inspection.json), the same 143 marks close into the same surface. At 66% a small arc remains at its center. The next press completes the check. The question and the result have separate notes and share a slide number. An ordinary backward press from the result returns to the question. Shift with an arrow is for jumping past a discussion during rehearsal or questions.

**Keep idle movement exceptional.** The indicator turns while the process is unresolved. The rest of the picture is stationary. A chart awaiting interpretation should usually stand completely still. Use a separate slide if the audience needs to cite, print or revisit one piece of evidence independently. Keep pauses off decorative entrances.

## What the inspection caught

The original five samples at quarter intervals almost missed the ring. Splitting the review at each speaking position shows the full ring twice, once as the destination and once as the next starting pose. Compare both strips at the same stage size.

~~~sh
npm run deck -- examples/join.json Join.html --audience
npm run deck -- examples/inspection.json Inspection.html --audience
npm run deck -- examples/inspection.json Practice.html --rehearse
npm run review -- Join.html proof/inspection-before
npm run review -- Inspection.html proof/inspection-after
~~~

The practice dock leaves the whole stage visible. The overlay trades part of one edge for a larger figure. Check the chart edge and the legend on both sides before using it. On a narrow screen the dock stacks vertically.

Automated checks cover multiple pauses, interrupting a move, replay, reverse, hidden script, mobile layout and private text exclusion. With reduced motion, each press still reveals just one step and the ring stays still. The export of the 2.1 second move has 127 frames at 60 fps including the final pose. The live wait adds no frames. These checks establish player behavior. Test the actual projector and ask a viewer to explain what the pending signal means before treating the example as a successful explanation.
