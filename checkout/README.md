# Fraud at checkout

Run `npm run build` in the repository root first.

Open `Checkout.html` and `Rehearsal.md` locally after building.

- [Read the script](talk.json)
- [See all 15 stops](Overview.png)
- [Inspect transitions](Sequence.png)

The [public demo](https://pres.amatlab.uk/) uses index.html with short cue titles. The local Checkout.html contains the full rehearsal notes. This is a design rehearsal. Double-click Checkout.command on macOS to launch the app, or open Checkout.html in a desktop browser. Select the slide number in the upper right to jump to any slide. Select an icon along the bottom to jump to a chapter. Press **F** to present, **Space** or **Right** to move forward, **Left** to reverse and **R** to replay the last transition. **H** puts notes on the audience screen. They are included in the file. The player follows the system reduced-motion preference.

## Continuous video

Open `Checkout.mp4` after export for a silent, continuous animation at 1920 × 1080 and 60 fps. Each chapter starts with the transition into its slide. Every animation runs at its programmed speed, immediately followed by the next one. Their combined length determines the duration.

To create or refresh the movie, follow the [setup guide](../CONTRIBUTING.md) and run `npm run video:checkout` from the repository root. The exporter uses Playwright, Chromium and FFmpeg with libx264. It replaces the MP4 after a successful encode.

## What to watch

- The two rear cards slide up out of view as the front card travels to the reader. The reader shows a loading ring while it checks a payment, then draws a check mark. On the next advance, one pass of light clears the terminal and reveals the individual ticks on the two dials. The two rings recede toward the center, where the chart opens into six four-hour groups. Heights show transaction counts. On slide 4 the gaps between the stripes close first. The four outer corners round as the six groups join into one blue card. The engraving, chip and numbers follow. A receipt shows the assumed delay between approval and a fraud report. The five chapter icons are equally spaced. Each advance fills a share of the line based on the planned speaking time of the slide just presented. The final line fills on arrival at the closing slide.
- The receipt retracts and the same card enters the model diagram. Its six model nodes line up along the chart axis. The chart then compares the policies on the same development traffic. Length encodes legitimate interruptions. The right-hand numbers count frauds.
- On slide 10, the interruption limit contracts into a point that spreads into the 1% reference line as the chart switches from totals to rates. The matrix counts frauds individually. Its ordering is illustrative.
- The observed flag count moves to the horizontal axis of a separate retrospective analysis. The end of the curve is drawn only on the next click. On slide 14 the axes and labels fade in place as the line shortens from the left until only its last point remains. That point changes from rust to blue, widens into a payment card and gains its engraving and chip before the other two cards fan out behind it.

## Evidence snapshot

This version uses aggregate development results available on December 12, 2026. The [snapshot](results.json) records file hashes. No payment records or model files are included. The analysis is exploratory and measures historical flags. The outcome of verification and the amount of fraud prevented are unknown.

| Policy in the chart | Fraud flags | Legitimate interruptions | Aggregate receipt in results/tables/temporal_followup |
| --- | ---: | ---: | --- |
| Six scores | 142 | 988 | ulb_checkout99_confirmation_stream.json |
| Rechecked flags | 142 | 714 | ulb_checkout99_rank_stream.json, filtered |
| With activity | 143 | 822 | ulb_checkout99_rank_stream.json, with_activity |
| With agreement | 144 | 943 | ulb_checkout99_agreement_stream.json, with_activity |

The volume chart uses all legitimate payments plus all frauds by period from the reference comparison in results/checkout99.md. The horizontal axis starts at replay hour zero, which is dataset hour 24.

The second row includes a model agreement check and a joint rank check. The intermediate comparison in ulb_checkout99_pairs_stream.json had 866 legitimate interruptions. The fourth row matches the decision mask from ulb_checkout99_rank_agreement.json. For six four-hour periods the fourth row is the source of the rate chart. Its 89 interruptions among 7,284 legitimate payments in the first period exceed the limit despite an overall rate below one percent.

The cost curve uses ulb_checkout99_key_bound.json, a distinct seven-score analysis. Its bound covers rules that are monotone in the scores within each four-hour block, without pacing. It is not a general limit on the model in the fourth row. The earlier reference's pattern analysis and timing assumptions are documented in the project's results/checkout99.md.

## Local editing

This custom SVG player uses the parent Stillpoint runtime. Edit the illustrations and their timing in modes/research.js and build.mjs. Edit the spoken script and estimated seconds in talk.json. Run `node build.mjs` here to rebuild without accessing the project. The HTML can then be copied by itself. The general Studio form does not edit this custom scene.

After setup, run `npm run test:checkout` from the repository root. Run `bash check.sh` here only when refreshing the checked-in overview. The motion check compares selected frames on reverse playback and permits minor raster rounding. The capture script is only for deliberately refreshing the snapshot from a specified aggregate results directory.
