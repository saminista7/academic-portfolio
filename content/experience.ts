// Roles, written up as research capability rather than as a job history.
// The figures are exact.

export interface Experience {
  slug: string;
  role: string;
  org: string;
  orgNote: string;
  period: string;
  /** The one sentence worth reading if nothing else is. */
  headline: string;
  metrics: { value: string; label: string }[];
  bullets: string[];
  /** Why this matters for research. Said once, no hedging. */
  whyItMatters: string;
  tags: string[];
}

export const experience: Experience[] = [
  {
    slug: "huawei-powerstar",
    role: "System Engineer, Analytics & AI Automation",
    org: "Huawei Technologies Bangladesh",
    orgNote: "Deployment partner to Robi Axiata",
    period: "July 2024 – April 2026",
    headline:
      "Led the PowerStar 2.0 energy-optimisation deployment across most of Robi Axiata’s national network, from a year-long trial through permanent rollout, achieving 7.79% power savings.",
    metrics: [
      { value: "7.79%", label: "power saving" },
      { value: "1 year", label: "trial before permanent rollout" },
      { value: "4×", label: "Galloping Horse Award" },
    ],
    bullets: [
      "Took the PowerStar 2.0 rollout from a year-long trial to permanent production as project leader.",
      "Forecast LTE traffic suppression from six months of daily and seven days of hourly KPI data, combining statistical and machine learning forecasters. The analysis fed the proposal behind a 2025 purchase order from Robi Axiata for new site planning and cell expansion.",
      "Applied machine learning to KPI forecasting and anomaly detection on live LTE and GSM network data, and built Python and SQL ETL pipelines over those datasets.",
      "Recognised with four Galloping Horse Awards (2024–2026), including as PowerStar 2.0 Project Leader and as SEC Rising Star.",
    ],
    whyItMatters:
      "This is where I learned that most of the difficulty in applied machine learning lives after deployment: monitoring, drift, and deciding who is accountable when a model is wrong. Those questions now shape what I want to study.",
    tags: ["Time series", "Anomaly detection", "Production ML", "Data engineering"],
  },
  {
    slug: "dready-raise-me",
    role: "AI Engineer, sole developer and technical project lead",
    org: "D-Ready",
    orgNote: "United Kingdom, remote",
    period: "April 2026 – present",
    headline:
      "Sole developer of RAISE-Me, a production four-agent LLM platform taken from concept to a working product, with responsible-AI governance implemented against ISO/IEC 42001 and the EU AI Act.",
    metrics: [
      { value: "4", label: "coordinated agents" },
      { value: "3", label: "model providers orchestrated" },
      { value: "ISO 42001", label: "governance implemented" },
    ],
    bullets: [
      "Designed and built four cooperating agents: Evaluate-Me (CV parsing and skills-gap analysis), Train-Me (a personalised tutor with rubric-based assessment), Jobify-Me (orchestration and agent handoffs), and Place-Me (employer matching).",
      "Multi-agent orchestration across OpenAI, Anthropic and Gemini models, with retrieval-augmented generation over vector databases and real-time voice tutoring.",
      "Implemented a responsible-AI regime aligned to ISO/IEC 42001 and the EU AI Act: explainability, bias detection, human-in-the-loop oversight, and audit trails.",
      "Built evaluation harnesses to check agent outputs, alongside rubric-based assessment in the Train-Me tutor.",
    ],
    whyItMatters:
      "Because the agents assess people and guide their next steps, the governance layer is not optional. Building it taught me how far apart a framework on paper and an auditable system are, which is the gap my research questions on accountable AI start from.",
    tags: ["LLM systems", "RAG", "Agentic AI", "AI governance", "Evaluation"],
  },
];

/** Smaller projects. They back up a claim rather than leading. */
export interface Artefact {
  title: string;
  note: string;
  summary: string;
  url?: string;
}

export const artefacts: Artefact[] = [
  {
    title: "Real-Time Bangla Sign Language Translation",
    note: "Ranked 1st of 20 projects, A+",
    summary:
      "Deep learning over holistic body and hand keypoints for sentence-level Bangla sign translation, built in the AUST Soft Computing Lab. A second low-resource Bangla project, and a multimodal one.",
  },
  {
    title: "ASR Evaluation System",
    note: "Open source",
    summary:
      "WER and CER scoring, text normalisation, and reusable evaluation modules for comparing pretrained Bangla and English speech-recognition models.",
    url: "https://github.com/saminista7/asr-evaluation-system",
  },
  {
    title: "Autonomous Trading Agentic AI (MVP)",
    note: "Open source",
    summary:
      "A modular agentic workflow with tool invocation, explicit state handling, guardrails and rule-constrained decisions over structured market data.",
    url: "https://github.com/saminista7/autonomous_trading_agentic_ai_mvp",
  },
];
