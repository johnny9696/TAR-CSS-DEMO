/* Figures from the 29 December 2026 manuscript. Figure 6 uses larger score labels. */
window.DEMO_PAPER = {
  "schemaVersion": 1,
  "source": {
    "file": "TAR_CSS_TASLP-2.pdf",
    "pageCount": 13,
    "updatedOn": "2026-12-29",
    "listeningSetsPerMetric": 32,
    "paperReportedListenersPerTest": 32,
    "mosResponsesPerModel": 160,
    "dmosResponsesPerModel": 256,
    "dataSource": "DailyTalk evaluation on 611 shared targets, selected listening-test sets and English NCSSD results",
    "dailyTalkObjectiveTargets": 611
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
  "abstract": "Conversational speech synthesis (CSS) uses dialogue history to generate contextually appropriate speech. However, temporal order, graph relations, and retrieval similarity alone may be insufficient to determine which historical utterances are useful for synthesis and how many to retain. We propose Task-loss-guided Ranked-prefix Conversational Speech Synthesis (TAR-CSS), which learns to select historical utterances using synthesis loss without explicit utterance-level relevance labels. During training, TAR-CSS compares synthesis losses for equal-sized contexts that differ by one utterance to guide retrieval scoring. The ranked prefix with the lowest synthesis loss determines the training target for the selection threshold. At inference, TAR-CSS retains utterances whose retrieval scores exceed the threshold predicted for each target utterance. Learned embeddings for missing modalities enable TAR-CSS to use historical utterances with unavailable acoustic or visual features. On the DailyTalk dataset, TAR-CSS achieved the lowest errors across all seven acoustic prediction metrics among eight CSS systems. It also received the highest mean opinion score (MOS) of 3.68 for naturalness and dialogue mean opinion score (D-MOS) of 3.86 for contextual appropriateness. Removing the ranking loss increased all seven acoustic errors and reduced D-MOS to 3.73. Without additional training or adaptation, TAR-CSS also achieved the lowest mel-spectrogram, energy, and utterance-duration errors on utterances sampled from the two English subsets of the NCSSD dataset. These results suggest that using synthesis loss to guide history selection can improve acoustic prediction and contextual appropriateness.",
  "overview": "TAR-CSS ranks earlier turns for the current utterance. During training, the model compares two contexts of the same size that differ by one utterance. The change in synthesis loss guides score correction. The lowest-loss prefix of the original ranking provides the target for the selection threshold. At inference, the predicted threshold determines which turns enter a query-centered graph for speech synthesis.",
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
      "src": "assets/figures/taslp_20261229/fig-1.png",
      "pdf": "assets/figures/taslp_20261229/fig-1.pdf",
      "caption": "Overview of TAR-CSS. The modality fusion encoder represents each turn. The synthesis backbone uses the lowest-loss ranked prefix during training and turns scoring above the predicted threshold at inference. A query-centered graph aggregates the selected turns for synthesis.",
      "section": "architecture",
      "sourcePage": 3,
      "sourceType": "Figure extracted from the manuscript",
      "width": 2048,
      "height": 632
    },
    {
      "id": "fig-2",
      "label": "Figure 2",
      "title": "Paired listening ratings against seven CSS systems",
      "src": "assets/figures/taslp_20261229/fig-2.png",
      "pdf": "assets/figures/taslp_20261229/fig-2.pdf",
      "caption": "Percentages of wins, ties, and losses for TAR-CSS relative to each comparison model on the DailyTalk dataset. Ratings were paired by listener and target utterance. A higher TAR-CSS rating indicates a win, an equal rating a tie, and a lower rating a loss. Panel (a) shows MOS results, and panel (b) shows D-MOS results.",
      "section": "results",
      "sourcePage": 7,
      "sourceType": "Figure extracted from the manuscript",
      "width": 2305,
      "height": 2400
    },
    {
      "id": "fig-3",
      "label": "Figure 3",
      "title": "Acoustic errors and D-MOS by dialogue history length",
      "src": "assets/figures/taslp_20261229/fig-3.png",
      "pdf": "assets/figures/taslp_20261229/fig-3.pdf",
      "caption": "Acoustic prediction errors and D-MOS across dialogue history lengths on the DailyTalk dataset. Panels (a)–(c) show P-DTW, E-DTW, and Mel-DTW, and panel (d) shows D-MOS.",
      "section": "results",
      "sourcePage": 8,
      "sourceType": "Figure extracted from the manuscript",
      "width": 4608,
      "height": 1356
    },
    {
      "id": "fig-4",
      "label": "Figure 4",
      "title": "History selection by speaker and turn distance",
      "src": "assets/figures/taslp_20261229/fig-4.png",
      "pdf": "assets/figures/taslp_20261229/fig-4.pdf",
      "caption": "History selection on the DailyTalk dataset. Panel (a) shows selection rate, aggregation weight share, and top-weight node share by speaker. Panel (b) shows selection rate and aggregation weight share by turn distance.",
      "section": "analysis",
      "sourcePage": 8,
      "sourceType": "Figure extracted from the manuscript",
      "width": 3000,
      "height": 3000
    },
    {
      "id": "fig-5",
      "label": "Figure 5",
      "title": "Paired ratings with missing modalities",
      "src": "assets/figures/taslp_20261229/fig-5.png",
      "pdf": "assets/figures/taslp_20261229/fig-5.pdf",
      "caption": "Percentages of wins, ties, and losses for the full input (T+A+V) relative to each missing-modality condition on the DailyTalk dataset. Ratings were paired by listener and target utterance. A higher full-input rating indicates a win, an equal rating a tie, and a lower rating a loss. Panel (a) shows MOS results, and panel (b) shows D-MOS results.",
      "section": "analysis",
      "sourcePage": 10,
      "sourceType": "Figure extracted from the manuscript",
      "width": 2380,
      "height": 2400
    },
    {
      "id": "fig-6",
      "label": "Figure 6",
      "title": "D-MOS by history length for the selection variants",
      "src": "assets/figures/taslp_20261229/fig-6.png?v=20261231-r2",
      "pdf": "assets/figures/taslp_20261229/fig-6.pdf?v=20261231-r2",
      "caption": "D-MOS by number of preceding utterances for TAR-CSS and four history selection variants on the DailyTalk dataset. Each point shows the mean contextual appropriateness rating for target utterances in the corresponding history-length group.",
      "section": "analysis",
      "sourcePage": 10,
      "sourceType": "Original plot with enlarged TAR-CSS score labels",
      "width": 2054,
      "height": 1326
    },
    {
      "id": "fig-7",
      "label": "Figure 7",
      "title": "Paired ratings for rank correction and history selection",
      "src": "assets/figures/taslp_20261229/fig-7.png",
      "pdf": "assets/figures/taslp_20261229/fig-7.pdf",
      "caption": "Percentages of wins, ties, and losses for TAR-CSS relative to each ablation variant on the DailyTalk dataset. Ratings were paired by listener and target utterance. A higher TAR-CSS rating indicates a win, an equal rating a tie, and a lower rating a loss. Segment widths and labels show percentages. Panel (a) shows MOS, and panel (b) shows D-MOS.",
      "section": "analysis",
      "sourcePage": 10,
      "sourceType": "Figure extracted from the manuscript",
      "width": 2600,
      "height": 2206
    }
  ],
  "tables": [
    {
      "id": "table-1",
      "label": "Table I",
      "title": "Listening scores and acoustic errors on the DailyTalk dataset",
      "headers": [
        "Model",
        "MOS ↑",
        "D-MOS ↑",
        "MCD ↓",
        "Mel-DTW ↓",
        "Mel-MAE ↓",
        "E-DTW ↓",
        "E-MAE ↓",
        "P-DTW ↓",
        "P-MAE ↓",
        "D-MAE (s) ↓"
      ],
      "rows": [
        [
          "Original",
          "\\(4.58 \\pm 0.13\\)",
          "\\(4.62 \\pm 0.08\\)",
          "—",
          "—",
          "—",
          "—",
          "—",
          "—",
          "—",
          "—"
        ],
        [
          "DailyTalk",
          "\\(3.49 \\pm 0.12\\)",
          "\\(3.68 \\pm 0.11\\)",
          "9.2693",
          "0.8026",
          "0.8957",
          "0.3844",
          "0.4270",
          "0.3232",
          "0.3198",
          "0.3630"
        ],
        [
          "FC-Talker",
          "\\(3.60 \\pm 0.15\\)",
          "\\(3.57 \\pm 0.10\\)",
          "9.2431",
          "0.7969",
          "0.8919",
          "0.3861",
          "0.4326",
          "0.3497",
          "0.3452",
          "0.3536"
        ],
        [
          "DialogueGCN",
          "\\(3.52 \\pm 0.15\\)",
          "\\(3.57 \\pm 0.12\\)",
          "9.3350",
          "0.8134",
          "0.8969",
          "0.4055",
          "0.4467",
          "0.3440",
          "0.3432",
          "0.3030"
        ],
        [
          "MSRGCN",
          "\\(3.65 \\pm 0.18\\)",
          "\\(3.67 \\pm 0.12\\)",
          "9.2250",
          "0.8346",
          "0.9255",
          "0.4068",
          "0.4447",
          "0.3386",
          "0.3412",
          "0.3240"
        ],
        [
          "ECSS",
          "\\(3.63 \\pm 0.15\\)",
          "\\(3.57 \\pm 0.14\\)",
          "9.3253",
          "0.8121",
          "0.9031",
          "0.3881",
          "0.4353",
          "0.3442",
          "0.3434",
          "0.3750"
        ],
        [
          "I³-CSS",
          "\\(3.54 \\pm 0.12\\)",
          "\\(3.63 \\pm 0.11\\)",
          "9.3026",
          "0.8014",
          "0.8863",
          "0.3869",
          "0.4282",
          "0.3429",
          "0.3403",
          "0.3554"
        ],
        [
          "RADKA-CSS",
          "\\(3.65 \\pm 0.16\\)",
          "\\(3.70 \\pm 0.09\\)",
          "9.2961",
          "0.8332",
          "0.9094",
          "0.4169",
          "0.4540",
          "0.3497",
          "0.3446",
          "0.2982"
        ],
        [
          "TAR-CSS (Ours)",
          "\\(3.68 \\pm 0.16\\)",
          "\\(3.86 \\pm 0.11\\)",
          "9.0442",
          "0.7400",
          "0.8262",
          "0.3815",
          "0.4238",
          "0.3122",
          "0.3134",
          "0.2417"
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
      "note": "The acoustic evaluation used 611 shared target utterances. Mel-MAE, E-MAE, and P-MAE used reference phoneme durations. DTW errors and D-MAE used target-free inference. The paper reports 32 listeners for each test (p. 6). The evaluation records count sets and include repeat participants. We report means and 95% confidence intervals for 160 MOS and 256 D-MOS ratings per system.",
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
          9.2693,
          0.8026,
          0.8957,
          0.3844,
          0.427,
          0.3232,
          0.3198,
          0.363
        ],
        [
          null,
          3.6,
          3.57,
          9.2431,
          0.7969,
          0.8919,
          0.3861,
          0.4326,
          0.3497,
          0.3452,
          0.3536
        ],
        [
          null,
          3.52,
          3.57,
          9.335,
          0.8134,
          0.8969,
          0.4055,
          0.4467,
          0.344,
          0.3432,
          0.303
        ],
        [
          null,
          3.65,
          3.67,
          9.225,
          0.8346,
          0.9255,
          0.4068,
          0.4447,
          0.3386,
          0.3412,
          0.324
        ],
        [
          null,
          3.63,
          3.57,
          9.3253,
          0.8121,
          0.9031,
          0.3881,
          0.4353,
          0.3442,
          0.3434,
          0.375
        ],
        [
          null,
          3.54,
          3.63,
          9.3026,
          0.8014,
          0.8863,
          0.3869,
          0.4282,
          0.3429,
          0.3403,
          0.3554
        ],
        [
          null,
          3.65,
          3.7,
          9.2961,
          0.8332,
          0.9094,
          0.4169,
          0.454,
          0.3497,
          0.3446,
          0.2982
        ],
        [
          null,
          3.68,
          3.86,
          9.0442,
          0.74,
          0.8262,
          0.3815,
          0.4238,
          0.3122,
          0.3134,
          0.2417
        ]
      ],
      "referenceRows": [
        0
      ],
      "rankingMode": "columns",
      "source": "Verified manuscript tables and listening-test aggregates",
      "dataset": "DailyTalk",
      "section": "results",
      "caption": "The acoustic evaluation used 611 shared target utterances. Mel-MAE, E-MAE, and P-MAE used reference phoneme durations. DTW errors and D-MAE used target-free inference. The paper reports 32 listeners for each test (p. 6). The evaluation records count sets and include repeat participants. We report means and 95% confidence intervals for 160 MOS and 256 D-MOS ratings per system.",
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
      "title": "Waveform quality on the DailyTalk dataset",
      "headers": [
        "Model",
        "Spk-Sim ↑",
        "WER ↓",
        "Emo-Sim ↑"
      ],
      "rows": [
        [
          "DailyTalk",
          "0.6241",
          "0.0813",
          "0.7187"
        ],
        [
          "FC-Talker",
          "0.6327",
          "0.0843",
          "0.7265"
        ],
        [
          "DialogueGCN",
          "0.6296",
          "0.0960",
          "0.7184"
        ],
        [
          "MSRGCN",
          "0.6020",
          "0.0858",
          "0.6940"
        ],
        [
          "ECSS",
          "0.6121",
          "0.0932",
          "0.7237"
        ],
        [
          "I³-CSS",
          "0.6173",
          "0.0871",
          "0.7277"
        ],
        [
          "RADKA-CSS",
          "0.6334",
          "0.0877",
          "0.7170"
        ],
        [
          "TAR-CSS (Ours)",
          "0.6285",
          "0.0864",
          "0.7466"
        ]
      ],
      "directions": [
        null,
        "max",
        "min",
        "max"
      ],
      "note": "All systems used the same HiFi-GAN vocoder to synthesize speech for the 611 target utterances. WER is expressed as a fraction.",
      "sourcePage": 7,
      "numericRows": [
        [
          null,
          0.6241,
          0.0813,
          0.7187
        ],
        [
          null,
          0.6327,
          0.0843,
          0.7265
        ],
        [
          null,
          0.6296,
          0.096,
          0.7184
        ],
        [
          null,
          0.602,
          0.0858,
          0.694
        ],
        [
          null,
          0.6121,
          0.0932,
          0.7237
        ],
        [
          null,
          0.6173,
          0.0871,
          0.7277
        ],
        [
          null,
          0.6334,
          0.0877,
          0.717
        ],
        [
          null,
          0.6285,
          0.0864,
          0.7466
        ]
      ],
      "referenceRows": [],
      "rankingMode": "columns",
      "source": "Verified manuscript tables and listening-test aggregates",
      "dataset": "DailyTalk",
      "section": "results",
      "caption": "All systems used the same HiFi-GAN vocoder to synthesize speech for the 611 target utterances. WER is expressed as a fraction.",
      "bestCells": [
        {
          "row": 6,
          "column": 1
        },
        {
          "row": 0,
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
      "title": "Cross-dataset generalization on the two English subsets of NCSSD",
      "headers": [
        "Model",
        "Mel-DTW ↓",
        "Mel-MAE ↓",
        "E-DTW ↓",
        "E-MAE ↓",
        "P-DTW ↓",
        "P-MAE ↓",
        "D-MAE (s) ↓",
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
      "note": "We evaluated all eight systems trained on the DailyTalk dataset without additional training or adaptation. D-MAE measures absolute utterance-duration error in seconds.",
      "sourcePage": 9,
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
      "source": "Verified manuscript tables and listening-test aggregates",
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
      "caption": "We evaluated all eight systems trained on the DailyTalk dataset without additional training or adaptation. D-MAE measures absolute utterance-duration error in seconds.",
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
      "title": "Missing modalities in the dialogue history",
      "headers": [
        "Text",
        "Audio",
        "Vision",
        "MOS ↑",
        "D-MOS ↑",
        "MCD ↓",
        "Mel-DTW ↓",
        "Mel-MAE ↓",
        "E-DTW ↓",
        "E-MAE ↓",
        "P-DTW ↓",
        "P-MAE ↓",
        "D-MAE (s) ↓"
      ],
      "rows": [
        [
          "✓",
          "✓",
          "✓",
          "\\(3.68 \\pm 0.16\\)",
          "\\(3.86 \\pm 0.11\\)",
          "9.0442",
          "0.7400",
          "0.8262",
          "0.3815",
          "0.4238",
          "0.3122",
          "0.3134",
          "0.2417"
        ],
        [
          "✓",
          "✓",
          "",
          "\\(3.73 \\pm 0.19\\)",
          "\\(3.85 \\pm 0.11\\)",
          "9.0516",
          "0.7398",
          "0.8262",
          "0.3816",
          "0.4230",
          "0.3109",
          "0.3123",
          "0.2413"
        ],
        [
          "✓",
          "",
          "✓",
          "\\(3.69 \\pm 0.18\\)",
          "\\(3.82 \\pm 0.10\\)",
          "9.0491",
          "0.7433",
          "0.8300",
          "0.3905",
          "0.4340",
          "0.3168",
          "0.3177",
          "0.2400"
        ],
        [
          "✓",
          "",
          "",
          "\\(3.68 \\pm 0.16\\)",
          "\\(3.81 \\pm 0.11\\)",
          "9.0778",
          "0.7439",
          "0.8309",
          "0.3902",
          "0.4328",
          "0.3111",
          "0.3119",
          "0.2413"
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
      "note": "Checkmarks identify the modalities available throughout the dialogue history at inference. We evaluated the same trained model under all four conditions. Listening scores show means and 95% confidence intervals.",
      "sourcePage": 10,
      "numericRows": [
        [
          null,
          null,
          null,
          3.68,
          3.86,
          9.0442,
          0.74,
          0.8262,
          0.3815,
          0.4238,
          0.3122,
          0.3134,
          0.2417
        ],
        [
          null,
          null,
          null,
          3.73,
          3.85,
          9.0516,
          0.7398,
          0.8262,
          0.3816,
          0.423,
          0.3109,
          0.3123,
          0.2413
        ],
        [
          null,
          null,
          null,
          3.69,
          3.82,
          9.0491,
          0.7433,
          0.83,
          0.3905,
          0.434,
          0.3168,
          0.3177,
          0.24
        ],
        [
          null,
          null,
          null,
          3.68,
          3.81,
          9.0778,
          0.7439,
          0.8309,
          0.3902,
          0.4328,
          0.3111,
          0.3119,
          0.2413
        ]
      ],
      "referenceRows": [],
      "rankingMode": "columns",
      "source": "Verified manuscript tables and listening-test aggregates",
      "dataset": "DailyTalk",
      "section": "analysis",
      "caption": "Checkmarks identify the modalities available throughout the dialogue history at inference. We evaluated the same trained model under all four conditions. Listening scores show means and 95% confidence intervals.",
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
          "column": 6
        },
        {
          "row": 0,
          "column": 7
        },
        {
          "row": 1,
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
          "row": 1,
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
      "title": "Rank correction and history selection on the DailyTalk dataset",
      "headers": [
        "Model",
        "MOS ↑",
        "D-MOS ↑",
        "Mel-DTW ↓",
        "Mel-MAE ↓",
        "E-DTW ↓",
        "E-MAE ↓",
        "P-DTW ↓",
        "P-MAE ↓",
        "D-MAE (s) ↓"
      ],
      "rows": [
        [
          "TAR-CSS (Ours)",
          "\\(3.68 \\pm 0.16\\)",
          "\\(3.86 \\pm 0.11\\)",
          "0.7400",
          "0.8262",
          "0.3815",
          "0.4238",
          "0.3122",
          "0.3134",
          "0.2417"
        ],
        [
          "w/o Rank Correction",
          "\\(3.56 \\pm 0.16\\)",
          "\\(3.73 \\pm 0.12\\)",
          "0.7911",
          "0.8761",
          "0.3959",
          "0.4389",
          "0.3228",
          "0.3247",
          "0.3827"
        ],
        [
          "w/o Rank Correction & Filtering",
          "\\(3.72 \\pm 0.13\\)",
          "\\(3.76 \\pm 0.13\\)",
          "0.8067",
          "0.8902",
          "0.3850",
          "0.4272",
          "0.3322",
          "0.3297",
          "0.3916"
        ],
        [
          "Top-K Selection (K=5)",
          "\\(3.63 \\pm 0.15\\)",
          "\\(3.69 \\pm 0.10\\)",
          "0.8134",
          "0.9029",
          "0.4021",
          "0.4485",
          "0.3460",
          "0.3454",
          "0.4092"
        ],
        [
          "Low Score",
          "\\(3.58 \\pm 0.16\\)",
          "\\(3.71 \\pm 0.10\\)",
          "0.8012",
          "0.8884",
          "0.4014",
          "0.4472",
          "0.3346",
          "0.3343",
          "0.3809"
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
      "note": "The combined ablation removed rank correction and adaptive filtering. Top-K Selection retained up to five utterances. Low Score retained utterances below the predicted threshold at inference. Listening scores show means and 95% confidence intervals.",
      "sourcePage": 10,
      "numericRows": [
        [
          null,
          3.68,
          3.86,
          0.74,
          0.8262,
          0.3815,
          0.4238,
          0.3122,
          0.3134,
          0.2417
        ],
        [
          null,
          3.56,
          3.73,
          0.7911,
          0.8761,
          0.3959,
          0.4389,
          0.3228,
          0.3247,
          0.3827
        ],
        [
          null,
          3.72,
          3.76,
          0.8067,
          0.8902,
          0.385,
          0.4272,
          0.3322,
          0.3297,
          0.3916
        ],
        [
          null,
          3.63,
          3.69,
          0.8134,
          0.9029,
          0.4021,
          0.4485,
          0.346,
          0.3454,
          0.4092
        ],
        [
          null,
          3.58,
          3.71,
          0.8012,
          0.8884,
          0.4014,
          0.4472,
          0.3346,
          0.3343,
          0.3809
        ]
      ],
      "referenceRows": [],
      "rankingMode": "columns",
      "source": "Verified manuscript tables and listening-test aggregates",
      "dataset": "DailyTalk",
      "section": "analysis",
      "caption": "The combined ablation removed rank correction and adaptive filtering. Top-K Selection retained up to five utterances. Low Score retained utterances below the predicted threshold at inference. Listening scores show means and 95% confidence intervals.",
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
      "title": "Acoustic error differences between predicted and oracle thresholds",
      "headers": [
        "Metric",
        "T+A+V",
        "T+A",
        "T+V",
        "T-only"
      ],
      "rows": [
        [
          "\\(\\Delta\\) MCD",
          "-0.0018",
          "0.0051",
          "-0.0033",
          "0.0162"
        ],
        [
          "\\(\\Delta\\) Mel-DTW",
          "0.0028",
          "0.0031",
          "0.0034",
          "0.0032"
        ],
        [
          "\\(\\Delta\\) Mel-MAE",
          "0.0040",
          "0.0044",
          "0.0050",
          "0.0050"
        ],
        [
          "\\(\\Delta\\) E-DTW",
          "0.0098",
          "0.0096",
          "0.0099",
          "0.0102"
        ],
        [
          "\\(\\Delta\\) E-MAE",
          "0.0110",
          "0.0102",
          "0.0114",
          "0.0117"
        ],
        [
          "\\(\\Delta\\) P-DTW",
          "0.0016",
          "0.0013",
          "0.0023",
          "0.0005"
        ],
        [
          "\\(\\Delta\\) P-MAE",
          "0.0018",
          "0.0010",
          "0.0024",
          "-0.0001"
        ],
        [
          "\\(\\Delta\\) D-MAE",
          "0.0028",
          "0.0039",
          "0.0009",
          "0.0026"
        ]
      ],
      "directions": [
        null,
        null,
        null,
        null,
        null
      ],
      "note": "Each entry gives the error with the predicted threshold minus the error with the oracle threshold across the same 611 targets. For each metric \\(M\\), the predicted threshold is \\(\\hat{\\tau}\\) and the oracle threshold is \\(\\tau^\\star\\). \\[\\Delta M=M(\\hat{\\tau})-M(\\tau^\\star).\\] Positive values favor the oracle threshold. Negative values favor the predicted threshold. T, A, and V denote text, audio, and vision.",
      "sourcePage": 11,
      "numericRows": [
        [
          null,
          -0.0018,
          0.0051,
          -0.0033,
          0.0162
        ],
        [
          null,
          0.0028,
          0.0031,
          0.0034,
          0.0032
        ],
        [
          null,
          0.004,
          0.0044,
          0.005,
          0.005
        ],
        [
          null,
          0.0098,
          0.0096,
          0.0099,
          0.0102
        ],
        [
          null,
          0.011,
          0.0102,
          0.0114,
          0.0117
        ],
        [
          null,
          0.0016,
          0.0013,
          0.0023,
          0.0005
        ],
        [
          null,
          0.0018,
          0.001,
          0.0024,
          -0.0001
        ],
        [
          null,
          0.0028,
          0.0039,
          0.0009,
          0.0026
        ]
      ],
      "referenceRows": [],
      "rankingMode": "none",
      "source": "Verified manuscript tables and listening-test aggregates",
      "dataset": "DailyTalk",
      "section": "analysis",
      "caption": "Each entry gives the error with the predicted threshold minus the error with the oracle threshold across the same 611 targets. For each metric \\(M\\), the predicted threshold is \\(\\hat{\\tau}\\) and the oracle threshold is \\(\\tau^\\star\\). \\[\\Delta M=M(\\hat{\\tau})-M(\\tau^\\star).\\] Positive values favor the oracle threshold. Negative values favor the predicted threshold. T, A, and V denote text, audio, and vision.",
      "bestCells": []
    }
  ],
  "links": {},
  "dataNotes": [
    "DailyTalk objective metrics use the same 611 target utterances across systems. The subset includes all 262 distinct listening-test targets and 349 further targets sampled at random.",
    "The paper reports 32 listeners for each test (p. 6). The evaluation records count sets and include repeat participants. We report means and 95% confidence intervals for 160 MOS and 256 D-MOS ratings per system.",
    "The figures report the percentages of matched ratings that favored each system or tied. The curated audio examples do not determine the aggregate scores.",
    "Best values include ties at the displayed precision and exclude the natural reference. Table VI reports signed differences.",
    "D-MAE measures absolute utterance-duration error in seconds."
  ]
};
