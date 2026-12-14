# TAR-CSS paper demo

[Live demo](https://johnny9696.github.io/TAR-CSS-DEMO/) · [Repository](https://github.com/johnny9696/TAR-CSS-DEMO)

Static English research demo updated on 14 December 2026 from the verified final paper tables and figures. Open `index.html` or serve this directory with a static HTTP server. No build step is required.

## Results and figures

- Abstract first, followed by the method overview, results, comparative audio and figure gallery.
- All six paper tables, with the final objective metrics and the updated 32 selected listening sets per metric: 160 MOS and 256 D-MOS responses per model. Sets are not unique listeners.
- All eight current paper figures in PNG and PDF. Win/tie/loss labels are percentages; the ablation D-MOS history plot uses the updated 3.50–4.05 axis limits.
- Table and figure labels consistently use **w/o Rank Correction & Filtering** for the combined ablation.
- D-MAE is absolute utterance-duration error in seconds. Threshold differences are predicted minus oracle errors.

Only the best displayed system values are green. Ties are included and the natural-reference Original row is excluded. Table VI compares differences across distinct metrics, so it does not highlight a column-wise winner.

The scorer is supervised by synthesis-loss differences between equal-sized contexts formed by adjacent exchanges. The lowest-loss prefix of the original ranking supplies the selection-threshold target. No reference target or synthesis loss is used for selection at inference.

## Listening examples

The MOS and D-MOS tabs are separate. MOS contains five examples spanning four annotated emotions. D-MOS contains eight examples spanning five emotions, two per history-length group (1–3, 4–6, 7–11 and 12–19 preceding utterances), with the corresponding dialogue history. Each example includes TAR-CSS, seven comparison systems and natural reference speech for the same target utterance.

Examples are curated using the updated listening results, with emotion diversity and history-length coverage taken into account. They are qualitative demonstrations, not a random or unbiased evaluation sample. Their selection does not change the aggregate result tables. Dataset emotion annotations are retained rather than inferred from synthesized speech.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and navigation |
| `assets/site.js` | Tables, figure gallery, audio comparison and filters |
| `assets/style.css` | Responsive layout |
| `assets/data/paper.js` | Verified paper metadata, figures and numerical results |
| `assets/data/samples.js` | Selected text, emotion, dialogue context and portable audio paths |
| `assets/figures/paper_20261214/` | Eight current PNG/PDF figures |
| `assets/audio/` | Self-contained evaluated waveform copies |
| `assets/vendor/mathjax/tex-svg.js` | Local mathematical notation renderer |
| `site-content.js` | Local site settings |

## Publication and privacy

GitHub Pages publishes the repository's main branch through the existing workflow. There is no full-manuscript Paper link. All playback paths are relative and do not depend on a private server or local storage mount. Only one audio element plays at a time.

The listening-test database, evaluator identities, credentials, private raw snapshots and internal source paths are not included. Selection provenance and validation reports are maintained separately in the private project workspace. Older asset directories may remain for compatibility; the active data files specify the current assets.
