// Work in progress. Nothing here is published or peer reviewed, and the page
// says so. Figures are copied from each repository's own write-up; if a number
// changes there, change it here, and never round an interim result upward.

export interface OngoingProject {
  slug: string;
  title: string;
  status: string;
  started: string;
  summary: string;
  findings: string[];
  repo: { label: string; url: string };
  topics: string[];
}

export const ongoing: OngoingProject[] = [
  {
    slug: "compression-shortcut-reliance",
    title: "Does compressing a medical image classifier change how much it relies on a shortcut?",
    status: "Ongoing",
    started: "December 2026",
    summary:
      "Compressed models are usually judged by test accuracy, which can stay high while the model leans on a spurious cue instead of the anatomy. I plant a controlled shortcut in brain tumour MRI (ResNet-18, five folds split by patient) and measure how often each pruned, quantised or distilled model follows it on counterfactual images. The plan, metrics and thresholds were written down before any experiment ran.",
    findings: [
      "Pruning and quantisation barely change shortcut reliance. Part of the small effect of pruning came from the extra fine tuning epochs, which a matched control on the dense model separates out.",
      "Distillation increased reliance under a strong shortcut, more so for smaller students (+2.1 to +3.3 points at unchanged accuracy), in 14 of 15 fold and width combinations.",
      "Under a weaker shortcut the effect cannot yet be separated from plain loss of capacity. That is the main open question.",
    ],
    repo: {
      label: "Code on GitHub",
      url: "https://github.com/saminista7/compression-shortcut-reliance",
    },
    topics: ["Medical imaging", "Model compression", "Robustness"],
  },
  {
    slug: "enf-timestamp-forensics",
    title: "How short can a recording be and still be dated from its mains hum?",
    status: "Ongoing, interim results",
    started: "October 2026",
    summary:
      "Grid frequency drifts by small random amounts that are shared across a whole synchronous area, and recordings made near electrical equipment pick up that drift as a faint hum. Forensic practice assumes roughly ten minutes of audio is needed to date a recording this way. I am testing whether that threshold holds across grids, using open frequency data from 15 synchronous areas on five continents.",
    findings: [
      "So far the threshold looks strongly grid dependent: at fixed recording quality, the minimum matchable length ranges from 71 to 308 seconds across the grids measured.",
      "The variation does not follow how volatile a grid is. The structure of the drift over time appears to matter more than its size.",
      "The data reader and an offset matcher that scores every alignment in one FFT pass (about 3 ms per day of reference data) are public.",
    ],
    repo: {
      label: "Code on GitHub",
      url: "https://github.com/saminista7/enf-timestamp-forensics",
    },
    topics: ["Signal forensics", "Power grids", "Time series"],
  },
];
