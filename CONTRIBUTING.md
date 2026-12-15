# Extending Stillpoint

## Reproduce the examples

Use Node.js 20 or newer with npm. From this repository’s root, `npm run build` uses only Node and the checked-in sources. It creates the Studio app, research and music players, illustration studies, both Checkout players and rehearsal files. Local web fonts ship with their licenses. No results server, AI service, browser extension or external analysis project is needed.

For testing and rendering, install the locked development dependencies and the matching Chromium shell. The first install needs a package registry and browser download. Use `CHROME=1` to substitute installed Google Chrome when needed. On Linux, Playwright may also require operating system libraries. Run `npx playwright install --with-deps chromium --only-shell` on a machine where installing them is appropriate.

~~~sh
npm ci
npm run browser
npm test
~~~

For video, install FFmpeg with libx264 and ffprobe on PATH. The encoder writes to a temporary file beside the destination and replaces the destination after success.

~~~sh
npm run video:checkout
ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of compact checkout/Checkout.mp4
~~~

With the supplied timings, expect 1,441 frames at 60 fps, 1920 × 1080, about 24.017 seconds and 15 chapters. Browser rasterization and encoder versions may change individual pixels and file hashes. Keep timing and labels reproducible. Compare rendered frames with a tolerance. The generated outputs are ignored by Git. The checked-in PNG studies document selected revisions.

## Choose an extension point

| I want to change | Edit first | Verify |
| --- | --- | --- |
| One talk, including its assets and data | A new project outside the skill with story.json and modes/feature.js | Build speaker and audience versions. Inspect every hold. |
| A style shared by several decks | A renderer in modes, then list it in the relevant story | Exercise forward, reverse, seek and reduced motion in each consumer. |
| A new editable Studio layout | The corresponding mode, assets/studio.html, assets/studio.js, examples and scripts/studio.mjs | Check create, duplicate, reorder, validation, open, save, presenter view and export. |
| Movement, type, navigation or keyboard behavior | assets/motion.js, direction.js, type.css, navigation.js or player.js | Run the full suite. Check existing temporary projects for backwards compatibility. |
| Review strips or video | scripts/lib/player.cjs for capture, scripts/lib/timing.cjs for timing, scripts/review.cjs or scripts/video.cjs for output | Check a custom deck and Checkout. Compare live and exported rest poses. |
| A new design lesson | research/reviews, then the appropriate study or SKILL.md | Name the counterexample. Try an unrelated topic before treating it as a default. |
| The Checkout example | checkout/talk.json, checkout/build.mjs, checkout/modes/research.js and checkout/results.json | Run npm run test:checkout after rebuilding. Keep the frozen snapshot unless deliberately updating the evidence. |

## Build a project outside the repo

~~~sh
npm run new -- ../lab-talk
npm run deck -- ../lab-talk/story.json ../lab-talk/speaker.html --rehearse
npm run deck -- ../lab-talk/story.json ../lab-talk/public.html --audience
node scripts/check.cjs ../lab-talk/public.html ../lab-talk/holds
npm run review -- ../lab-talk/public.html ../lab-talk/review-01
npm run video -- ../lab-talk/public.html ../lab-talk/reel.mp4
~~~

Replace the illustrative clock and its data together. Use a project-local renderer to prototype. If it works on a second subject, extract the smallest reusable function, keep the project-specific art local, and add a test and example. See [the rendering contract](AUTHORING.md). A custom player is edited in code. Studio edits the packaged music and academic project formats.

A skill user can point their agent at this repository’s SKILL.md. To install locally in Codex, place the whole checkout at a skill search location such as `~/.codex/skills/stillpoint` or symlink it there. Keep sibling scripts, research, assets, examples and modes together. New sessions in the repository also have [AGENTS.md](AGENTS.md). These are instructions for agents that load them. No background collector records conversations.

## Prove a change

- `npm run test:core` creates disposable projects and tests the build contract, audience text, frame sampling, chapter weights, keyboard jumps, staged reveals, script layout, interruption and long durations.
- `npm run test:studio` exercises the five treatments, type fitting, offline editing and exports, the research example and the illustration studies. Run `npm run build` first.
- `npm run test:video` renders a temporary Checkout movie and verifies exact frame count, resolution, frame rate, silence, contiguous chapters and public titles. It leaves the existing movie alone.
- `npm run test:checkout` verifies all fifteen stops, sampled reversal and live playback. The fresh frame sheet goes in proof/checkout. The reference sheet in checkout stays unchanged.
- `npm run review -- Side-A.html proof/study-01 explanatory` generates a labeled, paginated review of one mode. Choose a new directory each time. Record a judgment using the [review procedure](research/reviews/README.md). Repeat for other modes as needed.

For a distribution build, search for a known private sentence, inspect the source fields, check media metadata and open the file offline. Work from trusted local JavaScript. For project-specific redactions, prepare a dedicated public data object as in checkout/build.mjs. The audience flag replaces slide notes and removes pause notes. It leaves the renderer, source, public titles and custom data in the file.

## Work in small increments

Start a short-lived branch from the latest main. Choose one outcome a speaker, viewer or author can verify. Write down what would count as done, then make focused commits for the implementation, example and checks. Open a pull request with the evidence and any limitations. Keep unrelated work in a separate branch.

For feedback on a transition, identify the cue numbers, retain an example from before the change and compare at the same playback position. Use the [review procedure](research/reviews/README.md) to explain the result. After merging, carry unresolved questions into the next iteration.

## Refresh the animated examples

After the browser setup and `npm run build`, run `node scripts/previews.cjs` from the repository root with FFmpeg on PATH. It samples the built players at 20 fps, then writes four 720 × 405 GIFs to `docs/previews`. The brief pauses at the beginning and end apply only to these loops.

Edit the list at the top of the script to choose the file, first and last cue numbers, optional mode and opening movement. Use an audience build for a deck with private material. Review each loop at normal speed and check that its README caption and alternative text still fit.
