# Rigging a character for one gesture

Imagine a fictional museum burglary. The audience sees an empty plinth and a figure holding a small sculpture. One forearm lifts the sculpture into an existing pool of light. Once the hand settles, the presenter can talk for as long as needed. The empty plinth and the object tell the story.

## Draw the extremes first

Sketch the resting pose and the lifted pose on the same canvas. Mark the shoulder, elbow and wrist on both. Check that the elbow bends in the intended direction and the forearm keeps its length. Fill the figure with black. If the sculpture disappears against the coat, adjust the pose before adding any shading.

[Toon Boom’s cut-out workflow](https://docs.toonboom.com/help/harmony-20/premium/getting-started/cut-out.html) combines interpolated poses with replacement drawings. For this short gesture, start with a rigid sleeve and two hand drawings only if the grip changes. A major turn that reveals the far side of the face deserves a second drawing.

## Build a small SVG rig

- Paint the far arm, coat and near arm in depth order. Draw the coat behind the sleeve, including the parts hidden at rest. Extend rounded sleeve ends beneath one another at the elbow. Keep dark outlines off the concealed ends so a bend cannot expose a second seam. [Toon Boom explains the difference between jointed cut-outs and deformed artwork](https://docs.toonboom.com/help/harmony-20/essentials/rigging/about-articulation.html).
- Place the shoulder origin inside the coat, the forearm origin at the elbow and the hand origin inside the cuff. [Adobe’s attachment guide](https://helpx.adobe.com/adobe-character-animator/desktop/rigging/attachment-and-handles.html) illustrates how attachment points relate to overlapping shapes.
- Nest the forearm in the upper arm and the hand in the forearm. Inside the hand, paint the palm, sculpture and fingers in that order. Moving the forearm now carries the grip with it. Keep the plinth, pool of light and camera outside this chain.

For example, if the elbow lies 36 units right and 88 down from the shoulder, use an outer group for that placement and an inner group for rotation. The coordinates below are illustrative. [SVG transforms](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/transform) propagate to descendants.

```svg
<g transform="translate(36 88)">
  <g id="near-elbow" transform="rotate(-12)">
    <use href="#sleeve"/>
    <g transform="translate(0 90)">
      <use href="#palm"/>
      <use href="#sculpture"/>
      <use href="#fingers"/>
    </g>
  </g>
</g>
```

## Prove the movement

Sample the beginning, quarter, middle, three-quarter and final poses. Use a bright temporary background to expose gaps. Check that the grip stays closed and the wrist never separates from the cuff. Scrub backward from halfway. Reaching the same time should reproduce the same pose.

For Stillpoint, calculate the elbow angle directly from the fractional cue. Keep the light fixed in scene coordinates and clip its highlight to the moving sculpture. If a close-up adds information, give that camera move its own advance. Rehearse the resting frames with reduced motion enabled.
