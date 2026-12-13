# Spatial design for a place the audience can remember

Use this when a system has an overview worth returning to. Before drawing, answer one question. What will the audience see when we come back that they couldn't see at the start?

## Three techniques worth borrowing

- The [Eames Office account of *Powers of Ten*](https://www.eamesoffice.com/the-work/powers-of-ten/) describes choosing a Chicago park partly for the angle of the eventual galactic view. Plan the widest shot first. Place an unmistakable landmark in the frame at each scale. Check the midpoints between stops for a gap where neither landmark is visible.
- [Prezi's zoom sequence](https://support.prezi.com/hc/en-us/articles/19040250379287-How-to-turn-text-into-a-visual-story-with-Prezi-AI) groups connected ideas on a canvas. Give each location one purpose. A step that adds evidence to the current idea can happen without moving the camera.
- [Van Wijk and Nuij's camera study](https://www.win.tue.nl/~vanwijk/zoompan.pdf) explains why traversing between distant details at full magnification loses the relationship between them. Pull back enough for both to enter the frame, travel, then settle. [D3's zoom interpolator](https://d3js.org/d3-interpolate/zoom) implements the paper's model. Our simpler camera uses an optional midpoint and geometric interpolation between zoom factors.

## The study

Each cue gets its own rosette on a fixed celestial map. In the music demo, each looping figure suggests a different harmonic relationship. These are illustrations. The path shows order, and distance carries no numerical meaning. A narrow beam connects successive landmarks. Widen the frame to see two at once, then follow the beam to the next. When a cue supplies a percentage, the bright outer arc is its fraction of a full revolution. Explain the percentage in the cue's caption.

## Reuse

In `assets/motion.js`, give `spatialCamera` two poses in world coordinates and a progress value. Try a halfway pose when the endpoints would otherwise leave the screen together. Keep a common horizon. If a speaker wants to compare small differences, put precise values beside each other at the final stop. For reduced motion, seek directly to the target. If the audience could swap the locations and learn the same thing, consider the editorial mode.
