# How to give the room a question to answer

Begin with the comparison the audience needs to see. Decide what they already know, what you want them to be able to say afterward, and which figure could convince a skeptical listener. [MIT’s seminar planning exercise](https://mitcommlab.mit.edu/nse/wp-content/uploads/sites/4/2021/09/22.911Handout-PlanningYourTalk.pdf) is a useful starting point.

## Learn from a real defense

[MIT’s annotated review of two PhD defenses](https://mitcommlab.mit.edu/be/2026/02/25/defense-season-wrapped-what-makes-a-thesis-defense-great/) pairs a published Figure 3 with Viraat Goel’s talk version. He taught the audience how to read the map, removed peripheral details and enlarged selected features. His opening roadmap returned at section boundaries. Try the same sequence on your own figure. Keep the full panel available for questions.

## Direct a short paper discussion

For a concrete rehearsal, use [Heer and Robertson’s 2007 study of chart transitions](https://idl.uw.edu/papers/animated-transitions). The authors illustrate two routes from dots to bars. Their illustration explains the design choice. Experimental outcomes require their own evidence.

| Speaker cue | What the room sees | What the presenter does |
| --- | --- | --- |
| “Can you follow this point?” | One plot with a single outlined point | Explain the axes and wait for everyone to find it. |
| “Where will it land?” | A fixed view as the plot changes directly | Let the audience predict before advancing. |
| “Now watch the intermediate step.” | The same starting plot, with a pause at the dot plot before bars form | Keep scale and viewpoint consistent between the two demonstrations. |
| “What did the experiments measure?” | The relevant result from the paper with conditions, units, and source | Explain the task and comparison. Separate the study’s finding from the audience’s experience. |
| “Where does that conclusion stop?” | A short qualified finding beside the evidence | Name a task the study did not test. Invite a competing interpretation. |

If you use invented points, label them illustrative. A live demonstration cannot establish that staging universally improves performance. Read the relevant experiment before describing an effect size or direction.

## Rehearse the evidence

1. Ask a technical newcomer to name the question, the baseline and what one mark means. Give them a worked example before the aggregate plot. Label illustrative scores separately from measured results.
2. Ask a specialist which comparison could be misleading. Separate validation, held-out evaluation and time-ordered replay. Put the review budget and denominator next to the result. Identify training labels, fixed examples and test cases separately. Show variation across repeated draws and say what stayed fixed.
3. Compare the strongest relevant baseline, the proposed method and each component on matched cases. Show the cost of a gain. A retrospective error map can explain a failure without being an input to the model. State that distinction. Keep failed trials, settings and a searchable inventory available for questions. Count comparisons separately from distinct models.
4. Time each speaker with transitions and pauses. Agree on the exact handoff cue and leave a buffer. Rehearse with notes beside the figure or in a private overlay. Test the projector file separately, including the notes shortcut, and return from the appendix to the same cue.

## Explain a change in the numbers

When a speaker asks why a number changed, trace both values back to their runs before revising the explanation. A useful rehearsal exercise is to cover the title and ask a colleague to name the population, metric and decision rule.

- **Give each method a job.** Introduce a familiar baseline, the question it leaves open and the reason to try the next method. Explain one worked case before naming every variant. Keep a readable inventory for questions. When comparing two scoring rules, use the same example and positions, then change only the relationships being measured.
- **Separate training from evaluation.** Specify which examples stayed in training, which were removed, and where outcomes informed preprocessing, selection or evaluation. A count of confirmed positive examples can be much smaller than the full training set. For repeated samples, report the variation and whether the evaluation cases stayed fixed.
- **Explain rankings and decisions separately.** A score orders cases. A review rule selects cases. For a fixed review budget, name the fraction and population. For a live decision, show what earlier scores are available, when the threshold updates and why the actual alert rate can vary. Never imply that a live decision can see the rest of the day.
- **Name the denominator.** In an illustrative inspection, three defects occur at ranks 1, 4 and 10 with no ties. Average precision is the mean of 1, 2/4 and 3/10, or 60%. Reviewing four items finds two defects. Precision at four is 50% and recall is two thirds. One ranking supports all three numbers. Mark the change of question before changing the graphic.
- **Match the comparison to the claim.** Use the same population, split, preprocessing and budget to isolate a scoring change. When several things changed, describe the different evaluations and keep the causal explanation tentative. A time-ordered replay on previously inspected data is a development result. Say which future test is still needed.
- **Show the tradeoff.** Let the audience read the gain before revealing the cost. For paired decisions, count both newly flagged cases and previously flagged cases that dropped out. An unchanged total can hide a different set of cases. Label separate chart scales and avoid inferring equal effect sizes from equal slopes.

After a question, draft a short spoken bridge that fits the existing time slot. Keep the exact numbers and methodological detail available for follow-up. If a submitted figure needs correction, tell the speaker what to correct aloud and preserve the submitted artifact.

## Edit for a live room

- **Claim and evidence.** Draft one short sentence per finding. Read those sentences in order to check the argument. [Penn State’s assertion–evidence guide](https://writing.engr.psu.edu/assertion_evidence_EA.html) pairs each claim with visual support. Move the literature inventory, secondary analyses and derivations to backup material. Keep a method detail visible when it changes how to interpret the result.
- **Attention.** Establish the figure first. If needed, ease the camera into one panel and stop. On the next cue, use a light change or an outline to select a comparison. Leave its baseline, units, axes and error bars readable. Changing the brightness of a heatmap can change its meaning. Use an external bracket instead.
- **Uncertainty.** Say what one observation represents, how many independent observations were measured, and what interval or spread is displayed. Preserve meaningful null results and limits on generalization. If uncertainty is unreported, say so. [Nature’s reporting guidance](https://www.nature.com/documents/nr-reporting-life-sciences-research.pdf) explains why repeated measurements and independent samples need separate labels.
- **Credit.** Put a legible author, year and figure identifier next to borrowed evidence. Mark crops and redraws explicitly. Preserve the full citation, DOI, panel reference and transformations in a shareable reference list. [UW–Madison’s presentation guide](https://dept.writing.wisc.edu/wac/preparing-powerpoint-presentations/) discusses crediting visuals and keeping references available.
- **Access.** Say the takeaway aloud, including what the highlighted region shows. Pair color with shape or direct labels, caption clips and share a readable text equivalent. Test from the back row and with motion disabled. [University of Washington’s guidance for speakers](https://create.uw.edu/a11y-in-action/speakers-and-hosts-accessibility/) gives a broader checklist.

For a journal club, close on a methodological question. For a defense, return to the opening question and identify your contribution. For a [proposal committee](https://mitcommlab.mit.edu/aeroastro/commkit/phd-thesis-proposals/), distinguish completed evidence from planned tests and ask for a specific decision.
