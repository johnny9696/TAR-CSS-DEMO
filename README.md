# TAR-CSS paper demo

[Live demo](https://johnny9696.github.io/TAR-CSS-DEMO/) · [Repository](https://github.com/johnny9696/TAR-CSS-DEMO)

Static English research demo updated on 29 December 2026 from the verified final paper tables and figures. Open `index.html` or serve this directory with a static HTTP server. No build step is required.

## Results and figures

- Abstract first, followed by the method overview, results, comparative audio and figure gallery.
- All six tables use the final paper values. The DailyTalk objective evaluation covered the same 611 targets for all models, including the 262 unique listening-test targets and 349 additional randomly sampled targets. The English NCSSD evaluation is unchanged.
- The paper reports 32 listeners for each test (p. 6). The evaluation records contain 32 sets per test, including multiple sets from the same listeners. Each model received 160 MOS and 256 D-MOS ratings. Each table has a topic label and a description above the measurements.
- All seven figures from the 29 December manuscript are available in PNG and PDF. Figure 6 uses larger labels for the four TAR-CSS scores. Figure 3 shows pitch, energy, mel-spectrogram errors and D-MOS together by dialogue history length. Paired ratings are shown as percentages.
- Table and figure labels consistently use **w/o Rank Correction & Filtering** for the combined ablation.
- D-MAE is absolute utterance-duration error in seconds. Threshold differences are predicted minus oracle errors.

Only the best displayed system values are highlighted in light blue. Ties are included and the natural-reference Original row is excluded. Table VI compares differences across distinct metrics, so it does not highlight a column-wise winner.

The scorer is supervised by synthesis-loss differences between equal-sized contexts formed by adjacent exchanges. The lowest-loss prefix of the original ranking supplies the selection-threshold target. No reference target or synthesis loss is used for selection at inference.

## Listening examples

The [MOS](https://johnny9696.github.io/TAR-CSS-DEMO/#mos) and [D-MOS](https://johnny9696.github.io/TAR-CSS-DEMO/#dmos) sections have independent filters and playback controls. The original `#listening` link still opens the start of the listening examples. MOS contains five examples spanning three annotated emotions. D-MOS contains eight examples spanning four emotions, two per history-length group (1–3, 4–6, 7–11 and 12–19 preceding utterances), with the corresponding dialogue history. Each example includes TAR-CSS, seven comparison systems and natural reference speech for the same target utterance.

We selected targets with a mean TAR-CSS rating of at least 4 out of 5 that matched or exceeded the highest baseline mean for the same target. We prioritized varied emotions, score margins and a range of dialogue lengths. These curated examples illustrate the systems. The aggregate tables use the full selected listening-test sets. Emotions come from the dataset annotations.

Sample numbers stay fixed under filtering. Direct links such as [MOS 1](https://johnny9696.github.io/TAR-CSS-DEMO/#mos-1) and [D-MOS 8](https://johnny9696.github.io/TAR-CSS-DEMO/#dmos-8) open a specific example. The continuous history player plays the original preceding turns in sequence. The transcript stays visible and follows the current turn during playback. Each line can also be played separately. TAR-CSS and the recording appear together above the seven comparison systems. The two waveform previews are derived from the evaluated clips.

The header uses the English horizontal signature from [Hanyang University](https://www.hanyang.ac.kr/logo-application).

## Public code and paper links

Set `githubUrl` and `paperUrl` in [site-content.js](site-content.js) to the public HTTPS addresses as each resource becomes available. Each link opens in a new tab. An empty or invalid address keeps that resource marked “Coming soon” and disables navigation. Update the version on the `site-content.js` script tag in `index.html` when publishing new URLs to refresh cached settings.

The GitHub mark comes from [Primer Octicons](https://github.com/primer/octicons/blob/main/icons/mark-github-16.svg) under the [MIT license](assets/brand/octicons-LICENSE.txt).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and navigation |
| `assets/site.js` | Tables, figure gallery, audio comparison and filters |
| `assets/style.css` | Responsive layout |
| `assets/brand/hanyang-university.svg` | Hanyang University signature |
| `assets/data/listening.js` | Turn boundaries and waveform previews for the featured players |
| `assets/data/paper.js` | Verified paper metadata, figures and numerical results |
| `assets/data/samples.js` | Selected text, emotion, dialogue context and portable audio paths |
| `assets/figures/taslp_20261229/` | Seven current PNG/PDF figures |
| `assets/audio/selected_20261229/` | Evaluated waveform copies and continuous dialogue histories |
| `assets/vendor/mathjax/tex-svg.js` | Local mathematical notation renderer |
| `site-content.js` | Local site settings |

## Publication and privacy

GitHub Pages publishes the repository's main branch through the existing workflow. The manuscript and research code are linked separately when released. All playback paths are relative and do not depend on a private server or local storage mount. Only one audio element plays at a time.

The listening-test database, evaluator identities, credentials, private raw snapshots and internal source paths are not included. Selection provenance and validation reports are maintained separately in the private project workspace. Older asset directories may remain for compatibility; the active data files specify the current assets.
