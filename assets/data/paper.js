/* Final verified paper results; updated 2026-12-14. */
window.DEMO_PAPER = {
  "schemaVersion": 1,
  "source": {
    "file": "TAR_CSS_TASLP-12.pdf",
    "pageCount": 13,
    "updatedOn": "2026-12-14",
    "listeningSetsPerMetric": 32,
    "mosResponsesPerModel": 160,
    "dmosResponsesPerModel": 256,
    "dataSource": "Final verified paper tables and listening-test aggregates"
  },
  "title": "TAR-CSS: Task-Loss-Guided Ranked-Prefix Context Retrieval for Conversational Speech Synthesis",
  "shortTitle": "TAR-CSS",
  "authors": [
    "Jun-Bum Kim",
    "Nam-Seok Song",
    "Gaeun Kim",
    "Joon-Hyuk Chang"
  ],
  "affiliations": [
    "School of Electronics, Hanyang University, Seoul, 04763, Korea"
  ],
  "authorDetails": [
    {
      "name": "Jun-Bum Kim",
      "email": "johnny9696@hanyang.ac.kr"
    },
    {
      "name": "Nam-Seok Song",
      "email": "insang99@hanyang.ac.kr"
    },
    {
      "name": "Gaeun Kim",
      "email": "gaeun8389@hanyang.ac.kr"
    },
    {
      "name": "Joon-Hyuk Chang",
      "email": "jchang@hanyang.ac.kr",
      "corresponding": true,
      "designation": "Senior Member, IEEE"
    }
  ],
  "abstract": "Conversational speech synthesis (CSS) uses dialogue history to generate contextually appropriate speech. However, not all historical turns contribute equally to synthesizing a target utterance. Existing approaches construct dialogue context based on temporal order, predefined relations, or retrieval similarity, rather than explicitly using synthesis quality to supervise history selection. We propose Task-loss-guided Ranked-prefix Conversational Speech Synthesis (TAR-CSS), a method that learns which historical utterances to use as context for each target utterance. TAR-CSS ranks historical utterances by their relevance to the current utterance. During training, TAR-CSS uses the synthesis loss for the current utterance as the task loss for each candidate context. To train the retrieval scorer, it measures how this loss changes when the next-ranked utterance replaces the last utterance in a ranked prefix. TAR-CSS derives the training target for the selection threshold used at inference from the lowest-loss prefix of the original ranking. On the DailyTalk dataset, TAR-CSS achieved the highest dialogue mean opinion score (D-MOS: 3.86) and mean opinion score (MOS: 3.68) among eight synthesis systems, together with the lowest acoustic errors. Without additional training, it also achieved the lowest mel-spectrogram, energy, and utterance duration errors on the English subset of NCSSD. These results support synthesis-loss-guided history selection for contextually appropriate conversational speech synthesis.",
  "overview": "TAR-CSS learns which preceding utterances help synthesize the current turn and how many to retain. During training, equal-size context comparisons replace the last utterance of a ranked prefix with the next-ranked utterance to supervise score correction. The original ranked-prefix losses provide the best-prefix target for a sample-specific selection threshold. At inference, the learned scores and predicted threshold select history without reference acoustic targets. Local and global post-context modeling combine the selected context with the current utterance. A mixture-of-experts fusion encoder supports text, audio, and visual context, including missing audio or visual inputs when text remains available.",
  "indexTerms": [
    "Conversational Speech Synthesis",
    "Adaptive History Selection",
    "Multi-modal Context Modeling",
    "Missing-Modality Robustness"
  ],
  "figures": [
    {
      "id": "fig-1",
      "label": "Figure 1",
      "title": "TAR-CSS architecture",
      "src": "assets/figures/paper_20261214/fig-1.png",
      "pdf": "assets/figures/paper_20261214/fig-1.pdf",
      "caption": "Overview of TAR-CSS. Multimodal fusion produces local and global representations. Equal-size adjacent-exchange comparisons supervise retrieval-score correction, while the original ranked prefixes provide the training target for adaptive threshold prediction. Post-context modeling integrates selected history to condition the TTS backbone.",
      "contentDescription": "TAR-CSS architecture",
      "section": "architecture",
      "sourcePage": 3,
      "sourceType": "Final verified paper figure",
      "width": 2159,
      "height": 675
    },
    {
      "id": "fig-2",
      "label": "Figure 2",
      "title": "Matched MOS and D-MOS responses: comparison models",
      "src": "assets/figures/paper_20261214/fig-2.png",
      "pdf": "assets/figures/paper_20261214/fig-2.pdf",
      "caption": "Paired MOS and D-MOS ratings for TAR-CSS and each comparison model on the DailyTalk dataset. For the same listener and target utterance, a higher rating for TAR-CSS counts as a win, equal ratings as a tie, and a higher rating for the other model as a loss. Segment widths show percentages, and labels give percentages. Each model comparison includes 160 pairs for (a) MOS and 256 pairs for (b) D-MOS.",
      "contentDescription": "Matched MOS and D-MOS responses: comparison models",
      "section": "results",
      "sourcePage": 7,
      "sourceType": "Final verified paper figure",
      "width": 1929,
      "height": 2009
    },
    {
      "id": "fig-3",
      "label": "Figure 3",
      "title": "Acoustic performance by dialogue-history length",
      "src": "assets/figures/paper_20261214/fig-3.png",
      "pdf": "assets/figures/paper_20261214/fig-3.pdf",
      "caption": "Performance variation with respect to dialogue history length. From left to right, the figures visualize the evaluation results for pitch, energy, and mel-spectrogram, respectively.",
      "contentDescription": "Acoustic performance by dialogue-history length",
      "section": "results",
      "sourcePage": 8,
      "sourceType": "Final verified paper figure",
      "width": 3142,
      "height": 1031
    },
    {
      "id": "fig-4",
      "label": "Figure 4",
      "title": "D-MOS by dialogue-history length",
      "src": "assets/figures/paper_20261214/fig-4.png",
      "pdf": "assets/figures/paper_20261214/fig-4.pdf",
      "caption": "Mean D-MOS for original and synthesized speech on DailyTalk, grouped by history length. Each group contains 64 ratings per model across the selected 32 listening-test sets.",
      "contentDescription": "D-MOS by dialogue-history length",
      "section": "results",
      "sourcePage": 8,
      "sourceType": "Final verified paper figure",
      "width": 2054,
      "height": 1326
    },
    {
      "id": "fig-5",
      "label": "Figure 5",
      "title": "Which historical utterances are selected?",
      "src": "assets/figures/paper_20261214/fig-5.png",
      "pdf": "assets/figures/paper_20261214/fig-5.pdf",
      "caption": "History selection on DailyTalk dataset. (a) Selection rate, aggregation weight share, and top-weight node share by speaker. (b) Selection rate and aggregation weight share by turn distance.",
      "contentDescription": "Which historical utterances are selected?",
      "section": "analysis",
      "sourcePage": 9,
      "sourceType": "Final verified paper figure",
      "width": 3600,
      "height": 3600
    },
    {
      "id": "fig-6",
      "label": "Figure 6",
      "title": "Matched responses: missing-modality conditions",
      "src": "assets/figures/paper_20261214/fig-6.png",
      "pdf": "assets/figures/paper_20261214/fig-6.pdf",
      "caption": "Paired MOS and D-MOS ratings on the DailyTalk dataset for the full input (T+A+V) and each missing-modality condition. Win, Tie, and Loss denote higher, identical, and lower scores for the full input in pairs matched by listener and target utterance. Segment widths show percentages and labels give percentages. Each comparison includes 160 pairs for MOS in (a) and 256 for D-MOS in (b).",
      "contentDescription": "Matched responses: missing-modality conditions",
      "section": "analysis",
      "sourcePage": 9,
      "sourceType": "Final verified paper figure",
      "width": 1773,
      "height": 1788
    },
    {
      "id": "fig-7",
      "label": "Figure 7",
      "title": "D-MOS by history length: selection ablations",
      "src": "assets/figures/paper_20261214/fig-7.png",
      "pdf": "assets/figures/paper_20261214/fig-7.pdf",
      "caption": "Mean D-MOS by history length for TAR-CSS and its history selection variants on DailyTalk. Each group contains 64 ratings per model across the selected 32 listening-test sets.",
      "contentDescription": "D-MOS by history length: selection ablations",
      "section": "analysis",
      "sourcePage": 10,
      "sourceType": "Final verified paper figure",
      "width": 2054,
      "height": 1326
    },
    {
      "id": "fig-8",
      "label": "Figure 8",
      "title": "Matched responses: rank-correction and selection ablations",
      "src": "assets/figures/paper_20261214/fig-8.png",
      "pdf": "assets/figures/paper_20261214/fig-8.pdf",
      "caption": "Paired MOS and D-MOS ratings for TAR-CSS and each ablation variant on the DailyTalk dataset. Win, Tie, and Loss denote higher, identical, and lower ratings for TAR-CSS in pairs matched by listener and target utterance. Segment widths show percentages and labels give percentages. Each comparison includes 160 pairs for MOS in (a) and 256 for D-MOS in (b).",
      "contentDescription": "Matched responses: rank-correction and selection ablations",
      "section": "analysis",
      "sourcePage": 10,
      "sourceType": "Final verified paper figure",
      "width": 2108,
      "height": 1788
    }
  ],
  "tables": [
    {
      "id": "table-1",
      "label": "Table I",
      "title": "DailyTalk: naturalness, dialogue appropriateness, and acoustic prediction",
      "headers": [
        "Model",
        "MOS ↑",
        "D-MOS ↑",
        "MCD ↓",
        "Mel (DTW) ↓",
        "Mel (MAE) ↓",
        "E-DTW ↓",
        "E-MAE ↓",
        "P-DTW ↓",
        "P-MAE ↓",
        "D-MAE ↓"
      ],
      "rows": [
        [
          "Original",
          "\\(4.58 \\pm 0.13\\)",
          "\\(4.62 \\pm 0.08\\)",
          "-",
          "-",
          "-",
          "-",
          "-",
          "-",
          "-",
          "-"
        ],
        [
          "DailyTalk",
          "\\(3.49 \\pm 0.12\\)",
          "\\(3.68 \\pm 0.11\\)",
          "9.2942",
          "0.8112",
          "0.9017",
          "0.3866",
          "0.4301",
          "0.3314",
          "0.3264",
          "0.3723"
        ],
        [
          "FC-Talker",
          "\\(3.60 \\pm 0.15\\)",
          "\\(3.57 \\pm 0.10\\)",
          "9.2593",
          "0.8026",
          "0.8971",
          "0.3903",
          "0.4376",
          "0.3555",
          "0.3503",
          "0.3706"
        ],
        [
          "DialogueGCN",
          "\\(3.52 \\pm 0.15\\)",
          "\\(3.57 \\pm 0.12\\)",
          "9.3608",
          "0.8188",
          "0.8996",
          "0.4062",
          "0.4461",
          "0.3447",
          "0.3419",
          "0.3158"
        ],
        [
          "MSRGCN",
          "\\(3.65 \\pm 0.18\\)",
          "\\(3.67 \\pm 0.12\\)",
          "9.2819",
          "0.8413",
          "0.9292",
          "0.4071",
          "0.4445",
          "0.3451",
          "0.3462",
          "0.3358"
        ],
        [
          "ECSS",
          "\\(3.63 \\pm 0.15\\)",
          "\\(3.57 \\pm 0.14\\)",
          "9.3526",
          "0.8202",
          "0.9096",
          "0.3905",
          "0.4388",
          "0.3527",
          "0.3510",
          "0.3847"
        ],
        [
          "I³-CSS",
          "\\(3.54 \\pm 0.12\\)",
          "\\(3.63 \\pm 0.11\\)",
          "9.3503",
          "0.8107",
          "0.8915",
          "0.3878",
          "0.4302",
          "0.3500",
          "0.3458",
          "0.3708"
        ],
        [
          "RADKA-CSS",
          "\\(3.65 \\pm 0.16\\)",
          "\\(3.70 \\pm 0.09\\)",
          "9.3317",
          "0.8390",
          "0.9146",
          "0.4167",
          "0.4535",
          "0.3562",
          "0.3483",
          "0.3134"
        ],
        [
          "TAR-CSS (Ours)",
          "\\(3.68 \\pm 0.16\\)",
          "\\(3.86 \\pm 0.11\\)",
          "9.0633",
          "0.7442",
          "0.8291",
          "0.3846",
          "0.4264",
          "0.3170",
          "0.3172",
          "0.2520"
        ]
      ],
      "directions": [
        null,
        "max",
        "max",
        "min",
        "min",
        "min",
        "min",
        "min",
        "min",
        "min",
        "min"
      ],
      "note": "MOS and D-MOS are reported as mean ± 95% confidence-interval half-width for the selected 32 sets per metric (160 MOS and 256 D-MOS responses per model). The number of sets is not the number of unique listeners. D-MAE is absolute utterance-duration error in seconds. Original is a natural-speech reference and is excluded from best-value highlighting among synthesis systems.",
      "sourcePage": 7,
      "numericRows": [
        [
          null,
          4.58,
          4.62,
          null,
          null,
          null,
          null,
          null,
          null,
          null,
          null
        ],
        [
          null,
          3.49,
          3.68,
          9.2942,
          0.8112,
          0.9017,
          0.3866,
          0.4301,
          0.3314,
          0.3264,
          0.3723
        ],
        [
          null,
          3.6,
          3.57,
          9.2593,
          0.8026,
          0.8971,
          0.3903,
          0.4376,
          0.3555,
          0.3503,
          0.3706
        ],
        [
          null,
          3.52,
          3.57,
          9.3608,
          0.8188,
          0.8996,
          0.4062,
          0.4461,
          0.3447,
          0.3419,
          0.3158
        ],
        [
          null,
          3.65,
          3.67,
          9.2819,
          0.8413,
          0.9292,
          0.4071,
          0.4445,
          0.3451,
          0.3462,
          0.3358
        ],
        [
          null,
          3.63,
          3.57,
          9.3526,
          0.8202,
          0.9096,
          0.3905,
          0.4388,
          0.3527,
          0.351,
          0.3847
        ],
        [
          null,
          3.54,
          3.63,
          9.3503,
          0.8107,
          0.8915,
          0.3878,
          0.4302,
          0.35,
          0.3458,
          0.3708
        ],
        [
          null,
          3.65,
          3.7,
          9.3317,
          0.839,
          0.9146,
          0.4167,
          0.4535,
          0.3562,
          0.3483,
          0.3134
        ],
        [
          null,
          3.68,
          3.86,
          9.0633,
          0.7442,
          0.8291,
          0.3846,
          0.4264,
          0.317,
          0.3172,
          0.252
        ]
      ],
      "referenceRows": [
        0
      ],
      "rankingMode": "columns",
      "source": "Final verified tables, 2026-12-14",
      "dataset": "DailyTalk",
      "section": "results",
      "caption": "Listening-test scores and acoustic errors on DailyTalk. Mel-MAE, E-MAE, and P-MAE use reference phoneme durations; DTW-based errors and D-MAE use target-free inference.",
      "bestCells": [
        {
          "row": 8,
          "column": 1
        },
        {
          "row": 8,
          "column": 2
        },
        {
          "row": 8,
          "column": 3
        },
        {
          "row": 8,
          "column": 4
        },
        {
          "row": 8,
          "column": 5
        },
        {
          "row": 8,
          "column": 6
        },
        {
          "row": 8,
          "column": 7
        },
        {
          "row": 8,
          "column": 8
        },
        {
          "row": 8,
          "column": 9
        },
        {
          "row": 8,
          "column": 10
        }
      ]
    },
    {
      "id": "table-2",
      "label": "Table II",
      "title": "DailyTalk: waveform-level performance",
      "headers": [
        "Model",
        "Spk-Sim ↑",
        "WER ↓",
        "Emo-Sim ↑"
      ],
      "rows": [
        [
          "DailyTalk",
          "0.6213",
          "0.0933",
          "0.7078"
        ],
        [
          "FC-Talker",
          "0.6327",
          "0.0950",
          "0.7145"
        ],
        [
          "DialogueGCN",
          "0.6270",
          "0.1016",
          "0.7067"
        ],
        [
          "MSRGCN",
          "0.5953",
          "0.0952",
          "0.6863"
        ],
        [
          "ECSS",
          "0.6085",
          "0.1015",
          "0.7148"
        ],
        [
          "I³-CSS",
          "0.6133",
          "0.0968",
          "0.7095"
        ],
        [
          "RADKA-CSS",
          "0.6304",
          "0.0974",
          "0.7048"
        ],
        [
          "TAR-CSS (Ours)",
          "0.6297",
          "0.0933",
          "0.7260"
        ]
      ],
      "directions": [
        null,
        "max",
        "min",
        "max"
      ],
      "note": "All synthesized mel-spectrograms are reconstructed using the same HiFi-GAN vocoder. WER is retained as a fraction, matching the table in the manuscript.",
      "sourcePage": 7,
      "numericRows": [
        [
          null,
          0.6213,
          0.0933,
          0.7078
        ],
        [
          null,
          0.6327,
          0.095,
          0.7145
        ],
        [
          null,
          0.627,
          0.1016,
          0.7067
        ],
        [
          null,
          0.5953,
          0.0952,
          0.6863
        ],
        [
          null,
          0.6085,
          0.1015,
          0.7148
        ],
        [
          null,
          0.6133,
          0.0968,
          0.7095
        ],
        [
          null,
          0.6304,
          0.0974,
          0.7048
        ],
        [
          null,
          0.6297,
          0.0933,
          0.726
        ]
      ],
      "referenceRows": [],
      "rankingMode": "columns",
      "source": "Final verified tables, 2026-12-14",
      "dataset": "DailyTalk",
      "section": "results",
      "caption": "Waveform-level performance comparison on DailyTalk. All synthesized mel-spectrograms are reconstructed using the same HiFi-GAN vocoder.",
      "bestCells": [
        {
          "row": 1,
          "column": 1
        },
        {
          "row": 0,
          "column": 2
        },
        {
          "row": 7,
          "column": 2
        },
        {
          "row": 7,
          "column": 3
        }
      ]
    },
    {
      "id": "table-3",
      "label": "Table III",
      "title": "NCSSD: cross-dataset generalization without adaptation",
      "headers": [
        "Model",
        "Mel (DTW) ↓",
        "Mel (MAE) ↓",
        "E-DTW ↓",
        "E-MAE ↓",
        "P-DTW ↓",
        "P-MAE ↓",
        "D-MAE ↓",
        "Spk-Sim ↑",
        "Emo-Sim ↑",
        "WER ↓"
      ],
      "rows": [
        [
          "DailyTalk",
          "1.9248",
          "2.3175",
          "0.2548",
          "0.7913",
          "0.3030",
          "0.4781",
          "0.9051",
          "0.0243",
          "0.6867",
          "0.1098"
        ],
        [
          "FC-Talker",
          "1.9237",
          "2.3305",
          "0.2538",
          "0.8131",
          "0.3046",
          "0.4983",
          "0.8788",
          "0.0229",
          "0.6924",
          "0.1279"
        ],
        [
          "DialogueGCN",
          "1.9258",
          "2.3441",
          "0.2626",
          "0.8626",
          "0.4041",
          "0.5629",
          "0.8982",
          "0.0189",
          "0.6980",
          "0.1077"
        ],
        [
          "MSRGCN",
          "1.9161",
          "2.3378",
          "0.2278",
          "0.7515",
          "0.3950",
          "0.5743",
          "0.8900",
          "0.0131",
          "0.6939",
          "0.2103"
        ],
        [
          "ECSS",
          "1.9056",
          "2.4326",
          "0.2360",
          "0.7850",
          "0.2985",
          "0.5570",
          "0.8879",
          "0.0238",
          "0.6861",
          "0.1153"
        ],
        [
          "I³-CSS",
          "1.9127",
          "2.3157",
          "0.2454",
          "0.7766",
          "0.2962",
          "0.5384",
          "0.8906",
          "0.0250",
          "0.6904",
          "0.1085"
        ],
        [
          "RADKA-CSS",
          "1.9516",
          "2.4340",
          "0.2398",
          "0.7305",
          "0.3600",
          "0.5851",
          "0.9554",
          "0.0138",
          "0.6963",
          "0.1090"
        ],
        [
          "TAR-CSS (Ours)",
          "1.8965",
          "2.2815",
          "0.2268",
          "0.7242",
          "0.2990",
          "0.4832",
          "0.8431",
          "0.0210",
          "0.7010",
          "0.1098"
        ]
      ],
      "directions": [
        null,
        "min",
        "min",
        "min",
        "min",
        "min",
        "min",
        "min",
        "max",
        "max",
        "min"
      ],
      "note": "All models were trained on DailyTalk and evaluated on English NCSSD without additional training or adaptation. D-MAE is absolute utterance-duration error in seconds; WER is a fraction.",
      "sourcePage": 8,
      "numericRows": [
        [
          null,
          1.9248,
          2.3175,
          0.2548,
          0.7913,
          0.303,
          0.4781,
          0.9051,
          0.0243,
          0.6867,
          0.1098
        ],
        [
          null,
          1.9237,
          2.3305,
          0.2538,
          0.8131,
          0.3046,
          0.4983,
          0.8788,
          0.0229,
          0.6924,
          0.1279
        ],
        [
          null,
          1.9258,
          2.3441,
          0.2626,
          0.8626,
          0.4041,
          0.5629,
          0.8982,
          0.0189,
          0.698,
          0.1077
        ],
        [
          null,
          1.9161,
          2.3378,
          0.2278,
          0.7515,
          0.395,
          0.5743,
          0.89,
          0.0131,
          0.6939,
          0.2103
        ],
        [
          null,
          1.9056,
          2.4326,
          0.236,
          0.785,
          0.2985,
          0.557,
          0.8879,
          0.0238,
          0.6861,
          0.1153
        ],
        [
          null,
          1.9127,
          2.3157,
          0.2454,
          0.7766,
          0.2962,
          0.5384,
          0.8906,
          0.025,
          0.6904,
          0.1085
        ],
        [
          null,
          1.9516,
          2.434,
          0.2398,
          0.7305,
          0.36,
          0.5851,
          0.9554,
          0.0138,
          0.6963,
          0.109
        ],
        [
          null,
          1.8965,
          2.2815,
          0.2268,
          0.7242,
          0.299,
          0.4832,
          0.8431,
          0.021,
          0.701,
          0.1098
        ]
      ],
      "referenceRows": [],
      "rankingMode": "columns",
      "source": "Final verified tables, 2026-12-14",
      "dataset": "NCSSD (CL-EN and RC-EN)",
      "section": "results",
      "columnGroups": [
        {
          "label": "Acoustic prediction",
          "start": 1,
          "span": 7
        },
        {
          "label": "Waveform evaluation",
          "start": 8,
          "span": 3
        }
      ],
      "caption": "Cross-dataset generalization results on NCSSD. All models are trained on DailyTalk and evaluated on NCSSD without any additional training or adaptation.",
      "bestCells": [
        {
          "row": 7,
          "column": 1
        },
        {
          "row": 7,
          "column": 2
        },
        {
          "row": 7,
          "column": 3
        },
        {
          "row": 7,
          "column": 4
        },
        {
          "row": 5,
          "column": 5
        },
        {
          "row": 0,
          "column": 6
        },
        {
          "row": 7,
          "column": 7
        },
        {
          "row": 5,
          "column": 8
        },
        {
          "row": 7,
          "column": 9
        },
        {
          "row": 2,
          "column": 10
        }
      ]
    },
    {
      "id": "table-4",
      "label": "Table IV",
      "title": "Missing-modality robustness",
      "headers": [
        "Text",
        "Audio",
        "Vision",
        "MOS ↑",
        "D-MOS ↑",
        "Mel (DTW) ↓",
        "Mel (MAE) ↓",
        "MCD ↓",
        "E-DTW ↓",
        "E-MAE ↓",
        "P-DTW ↓",
        "P-MAE ↓",
        "D-MAE ↓"
      ],
      "rows": [
        [
          "✓",
          "✓",
          "✓",
          "\\(3.68 \\pm 0.16\\)",
          "\\(3.86 \\pm 0.11\\)",
          "0.7442",
          "0.8291",
          "9.0633",
          "0.3846",
          "0.4264",
          "0.3170",
          "0.3172",
          "0.2520"
        ],
        [
          "✓",
          "✓",
          "",
          "\\(3.73 \\pm 0.19\\)",
          "\\(3.85 \\pm 0.11\\)",
          "0.7442",
          "0.8291",
          "9.0676",
          "0.3852",
          "0.4262",
          "0.3158",
          "0.3162",
          "0.2521"
        ],
        [
          "✓",
          "",
          "✓",
          "\\(3.69 \\pm 0.18\\)",
          "\\(3.82 \\pm 0.10\\)",
          "0.7481",
          "0.8337",
          "9.0659",
          "0.3926",
          "0.4361",
          "0.3220",
          "0.3220",
          "0.2497"
        ],
        [
          "✓",
          "",
          "",
          "\\(3.68 \\pm 0.16\\)",
          "\\(3.81 \\pm 0.11\\)",
          "0.7490",
          "0.8347",
          "9.0906",
          "0.3931",
          "0.4356",
          "0.3152",
          "0.3156",
          "0.2521"
        ]
      ],
      "directions": [
        null,
        null,
        null,
        "max",
        "max",
        "min",
        "min",
        "min",
        "min",
        "min",
        "min",
        "min",
        "min"
      ],
      "note": "Text is always available. Missing audio and/or vision is removed from the entire dialogue context. MOS and D-MOS show the updated 32-set means and 95% confidence intervals.",
      "sourcePage": 9,
      "numericRows": [
        [
          null,
          null,
          null,
          3.68,
          3.86,
          0.7442,
          0.8291,
          9.0633,
          0.3846,
          0.4264,
          0.317,
          0.3172,
          0.252
        ],
        [
          null,
          null,
          null,
          3.73,
          3.85,
          0.7442,
          0.8291,
          9.0676,
          0.3852,
          0.4262,
          0.3158,
          0.3162,
          0.2521
        ],
        [
          null,
          null,
          null,
          3.69,
          3.82,
          0.7481,
          0.8337,
          9.0659,
          0.3926,
          0.4361,
          0.322,
          0.322,
          0.2497
        ],
        [
          null,
          null,
          null,
          3.68,
          3.81,
          0.749,
          0.8347,
          9.0906,
          0.3931,
          0.4356,
          0.3152,
          0.3156,
          0.2521
        ]
      ],
      "referenceRows": [],
      "rankingMode": "columns",
      "source": "Final verified tables, 2026-12-14",
      "dataset": "DailyTalk",
      "section": "analysis",
      "caption": "Ablation study on the modality fusion encoder under missing-modality scenarios. Text is always available, while audio and/or visual modalities are entirely missing from the dialogue context. Checkmarks indicate the available modalities.",
      "bestCells": [
        {
          "row": 1,
          "column": 3
        },
        {
          "row": 0,
          "column": 4
        },
        {
          "row": 0,
          "column": 5
        },
        {
          "row": 1,
          "column": 5
        },
        {
          "row": 0,
          "column": 6
        },
        {
          "row": 1,
          "column": 6
        },
        {
          "row": 0,
          "column": 7
        },
        {
          "row": 0,
          "column": 8
        },
        {
          "row": 1,
          "column": 9
        },
        {
          "row": 3,
          "column": 10
        },
        {
          "row": 3,
          "column": 11
        },
        {
          "row": 2,
          "column": 12
        }
      ]
    },
    {
      "id": "table-5",
      "label": "Table V",
      "title": "Rank correction and history-selection ablation",
      "headers": [
        "Model",
        "MOS ↑",
        "D-MOS ↑",
        "Mel (DTW) ↓",
        "Mel (MAE) ↓",
        "E-DTW ↓",
        "E-MAE ↓",
        "P-DTW ↓",
        "P-MAE ↓",
        "D-MAE ↓"
      ],
      "rows": [
        [
          "TAR-CSS (Ours)",
          "\\(3.68 \\pm 0.16\\)",
          "\\(3.86 \\pm 0.11\\)",
          "0.7442",
          "0.8291",
          "0.3846",
          "0.4264",
          "0.3170",
          "0.3172",
          "0.2520"
        ],
        [
          "w/o Rank Correction",
          "\\(3.56 \\pm 0.16\\)",
          "\\(3.73 \\pm 0.12\\)",
          "0.7993",
          "0.8800",
          "0.3982",
          "0.4439",
          "0.3293",
          "0.3296",
          "0.3997"
        ],
        [
          "w/o Rank Correction & Filtering",
          "\\(3.72 \\pm 0.13\\)",
          "\\(3.76 \\pm 0.13\\)",
          "0.8148",
          "0.8978",
          "0.3892",
          "0.4318",
          "0.3398",
          "0.3368",
          "0.4063"
        ],
        [
          "Top-K Selection (K=5)",
          "\\(3.63 \\pm 0.15\\)",
          "\\(3.69 \\pm 0.10\\)",
          "0.8207",
          "0.9067",
          "0.4067",
          "0.4518",
          "0.3518",
          "0.3495",
          "0.4138"
        ],
        [
          "Low Score",
          "\\(3.58 \\pm 0.16\\)",
          "\\(3.71 \\pm 0.10\\)",
          "0.8075",
          "0.8920",
          "0.4033",
          "0.4489",
          "0.3432",
          "0.3411",
          "0.3937"
        ]
      ],
      "directions": [
        null,
        "max",
        "max",
        "min",
        "min",
        "min",
        "min",
        "min",
        "min",
        "min"
      ],
      "note": "Low Score uses the trained TAR-CSS model and retains history below the predicted threshold. The combined ablation removes rank correction and adaptive filtering. Top-K Selection uses K=5. Green cells indicate the best displayed value, including ties.",
      "sourcePage": 10,
      "numericRows": [
        [
          null,
          3.68,
          3.86,
          0.7442,
          0.8291,
          0.3846,
          0.4264,
          0.317,
          0.3172,
          0.252
        ],
        [
          null,
          3.56,
          3.73,
          0.7993,
          0.88,
          0.3982,
          0.4439,
          0.3293,
          0.3296,
          0.3997
        ],
        [
          null,
          3.72,
          3.76,
          0.8148,
          0.8978,
          0.3892,
          0.4318,
          0.3398,
          0.3368,
          0.4063
        ],
        [
          null,
          3.63,
          3.69,
          0.8207,
          0.9067,
          0.4067,
          0.4518,
          0.3518,
          0.3495,
          0.4138
        ],
        [
          null,
          3.58,
          3.71,
          0.8075,
          0.892,
          0.4033,
          0.4489,
          0.3432,
          0.3411,
          0.3937
        ]
      ],
      "referenceRows": [],
      "rankingMode": "columns",
      "source": "Final verified tables, 2026-12-14",
      "dataset": "DailyTalk",
      "section": "analysis",
      "caption": "Ablation of rank correction and history selection on DailyTalk. Low Score selects historical utterances below the predicted threshold at inference.",
      "bestCells": [
        {
          "row": 2,
          "column": 1
        },
        {
          "row": 0,
          "column": 2
        },
        {
          "row": 0,
          "column": 3
        },
        {
          "row": 0,
          "column": 4
        },
        {
          "row": 0,
          "column": 5
        },
        {
          "row": 0,
          "column": 6
        },
        {
          "row": 0,
          "column": 7
        },
        {
          "row": 0,
          "column": 8
        },
        {
          "row": 0,
          "column": 9
        }
      ]
    },
    {
      "id": "table-6",
      "label": "Table VI",
      "title": "Predicted versus oracle threshold acoustic errors",
      "headers": [
        "Metric",
        "T+A+V",
        "T+A",
        "T+V",
        "T"
      ],
      "rows": [
        [
          "\\(\\Delta\\) MCD",
          "0.0037",
          "0.0088",
          "0.0037",
          "0.0154"
        ],
        [
          "\\(\\Delta\\) Mel-DTW",
          "0.0033",
          "0.0035",
          "0.0037",
          "0.0039"
        ],
        [
          "\\(\\Delta\\) Mel-MAE",
          "0.0044",
          "0.0046",
          "0.0049",
          "0.0052"
        ],
        [
          "\\(\\Delta\\) E-DTW",
          "0.0104",
          "0.0104",
          "0.0095",
          "0.0107"
        ],
        [
          "\\(\\Delta\\) E-MAE",
          "0.0117",
          "0.0110",
          "0.0111",
          "0.0121"
        ],
        [
          "\\(\\Delta\\) P-DTW",
          "0.0016",
          "0.0011",
          "0.0031",
          "0.0006"
        ],
        [
          "\\(\\Delta\\) P-MAE",
          "0.0015",
          "0.0010",
          "0.0031",
          "0.0001"
        ],
        [
          "\\(\\Delta\\) D-MAE",
          "0.0031",
          "0.0037",
          "0.0011",
          "0.0030"
        ]
      ],
      "directions": [
        null,
        null,
        null,
        null,
        null
      ],
      "note": "Each entry reports predicted-threshold error minus oracle-threshold error: \\[\\Delta M=M(\\hat{\\tau})-M(\\tau^\\star).\\] Here \\(M\\) is the acoustic metric, \\(\\hat{\\tau}\\) the predicted threshold, and \\(\\tau^\\star\\) the oracle threshold. No column-wise best value is highlighted because rows use different metrics.",
      "sourcePage": 10,
      "numericRows": [
        [
          null,
          0.0037,
          0.0088,
          0.0037,
          0.0154
        ],
        [
          null,
          0.0033,
          0.0035,
          0.0037,
          0.0039
        ],
        [
          null,
          0.0044,
          0.0046,
          0.0049,
          0.0052
        ],
        [
          null,
          0.0104,
          0.0104,
          0.0095,
          0.0107
        ],
        [
          null,
          0.0117,
          0.011,
          0.0111,
          0.0121
        ],
        [
          null,
          0.0016,
          0.0011,
          0.0031,
          0.0006
        ],
        [
          null,
          0.0015,
          0.001,
          0.0031,
          0.0001
        ],
        [
          null,
          0.0031,
          0.0037,
          0.0011,
          0.003
        ]
      ],
      "referenceRows": [],
      "rankingMode": "none",
      "source": "Final verified tables, 2026-12-14",
      "dataset": "DailyTalk",
      "section": "analysis",
      "caption": "Differences in acoustic metrics between predicted and oracle thresholds. Positive values indicate lower errors with the oracle threshold. T, A, and V denote text, audio, and vision.",
      "bestCells": []
    }
  ],
  "links": {},
  "dataNotes": [
    "Tables and figures reflect the final verified results updated on 2026-12-14.",
    "Listening-test aggregates use the selected 32 sets per metric, with 160 MOS and 256 D-MOS responses per model. The selected cohort is not an unselected random sample.",
    "Confidence intervals follow the evaluation results page. Win/tie/loss figures report matched-response percentages, not significance tests.",
    "Best-value highlighting excludes Original and includes ties at the displayed precision. Table VI reports differences and has no best-value highlighting.",
    "D-MAE denotes absolute utterance-duration error in seconds."
  ]
};
