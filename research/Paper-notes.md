# Can you keep up?

Open `Research.html` after building or [see the twelve frames](../Research.png). The subject is object tracking in Experiment 1 of [Heer and Robertson, 2007](https://idl.uw.edu/papers/animated-transitions). [Open the paper at Figure 6](https://idl.cs.washington.edu/files/2007-AnimatedTransitions-InfoVis.pdf#page=6).

## Rehearsal

1. **The eye and the bar**. Advance once and wait until the room has found the gold bar. The third of eight bars represents 13 of 100 invented units. Its color drops away before the eight bars join into a strip and curl into a ring. Pause on cue 3. Ask someone to point, then reveal the answer. Under reduced motion the player jumps between poses.
2. **The measurement**. The close-up on cue 5 shows a hypothetical 160-pixel miss in diagram coordinates. The target stays visible for teaching. The actual experiment used two targets and hid the display before the clicks. Each of 24 adults completed 288 trials. Section 5.1 explains the distance measure.
3. **The mechanism**. Cues 7 and 8 draw invented screen paths to the same endpoint. In the staged illustration, doubling the axis limits first halves the offset of the point from the origin. The next movement represents a change in data. The lines show the path of a mark, not recorded eye movements.
4. **The evidence**. Read the bottom three categories on cue 9. Advance to compare the direct animation with each static cut. Wait for the room to read the scale. Cue 11 changes the axis range and focuses on the two direct versus staged contrasts reported below 0.05 using Fisher’s LSD in section 5.1.1. Zoom and filter favored staging (p = 0.026). Time change favored direct animation (p = 0.002). The p-values do not quantify practical importance.
5. **The limit**. The paper tested short-term tracking with chart-literate adults on desktop displays. Whether a lecture audience retains material is a separate question. Keep the full paper available for questions.

## Reading the figure

The displayed values and whiskers are estimates digitized from the PDF artwork. The graph on page 6 places 0 at approximately 126.42 PDF points from the top and 250 at 47.96. For each series, use the midpoint of the vertical whisker as the plotted mean. Subtract its vertical coordinate from 126.42 and multiply by 250 divided by 78.46. Round means to whole pixels. Use half the vertical whisker length on the same scale for each drawn half-span. The paper does not specify what statistical interval those whiskers represent. The source drawing has limited precision. Use the paper for the authors’ conclusions.

The [project data](../examples/tracking.json) contains all eight rows in the original order. The final view enlarges two comparisons and drops the instant-cut series. The first study measured target location. The second study addressed changes in value and is outside this talk.

Open Speaker view on a separate display before presenting. Exported HTML includes notes and sources. H displays them on the audience screen.
