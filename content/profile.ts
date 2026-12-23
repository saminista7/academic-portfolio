// Every fact the site states about me. Components read from here, so a change
// lands in one place. Figures match the CV and the papers exactly.

export const profile = {
  name: "Ahnaf Samin",
  // I graduated in 2024, so never "undergraduate" or "final-year student".
  title: "AI Engineer and Researcher",
  positioning:
    "Deep learning for the security of cyber-physical systems and for medical AI, where a model’s failure actually costs something.",
  location: "Dhaka, Bangladesh",
  timezone: "Asia/Dhaka (UTC+6)",
  email: "ahnaf.samin7@gmail.com",
  orcid: "0009-0004-1047-6632",
  links: {
    orcid: "https://orcid.org/0009-0004-1047-6632",
    scholar: "https://scholar.google.com/citations?user=47pPaFUAAAAJ",
    github: "https://github.com/saminista7",
    linkedin: "https://www.linkedin.com/in/ahnafsaminbd7/",
  },
  cvFile: "/Ahnaf_Samin_Academic_CV_6.2.1.pdf",
  cvVersion: "7.2",
  siteUrl: "https://ahnaf-samin.vercel.app",

  degree: {
    award: "B.Sc. in Computer Science and Engineering",
    institution: "Ahsanullah University of Science and Technology (AUST)",
    period: "February 2020 – April 2024",
    cgpa: "3.48 / 4.00",
    conferred: 2024,
  },
  ielts: "7.0",

  // Funding is the requirement; the degree title is not.
  objective: {
    cycle: "Fall 2027",
    levels: "MSc, PhD, or combined MSc+PhD",
    line: "Seeking a fully funded graduate place for Fall 2027. An MSc, a PhD, or a combined programme are all valid outcomes. Full funding is the hard requirement, the degree title is not.",
  },

  // Three checkable facts, shown under the name.
  statusStrip: [
    "CSE graduate, AUST (2024)",
    "3 peer-reviewed publications",
    "2+ years industry ML",
  ],

  researchInterests: [
    "Security of cyber-physical systems: intrusion and anomaly detection for smart grids and other critical infrastructure",
    "Trustworthy AI for medicine: medical image analysis and clinical data, evaluated honestly",
    "Robustness: how models behave under distribution shift and shortcuts, including after compression",
    "Accountable LLM agents: retrieval-augmented generation, multi-agent systems and how to audit them",
  ],
} as const;

// Research statement. Prose rather than a skills list.
export const researchStatement = {
  lead: "I work on deep learning in the three conditions that make it hard to do honestly: when the data is scarce, when the system is already deployed, and when being wrong has a cost.",
  paragraphs: [
    "Smart-grid SCADA brought all three together. Intrusion detection on power-system telemetry is a severely imbalanced multivariate time-series problem where a false negative is a compromised substation. My first-author paper in Scientific Reports pairs mutual-information feature selection with a CNN-Transformer-BiGRU hybrid and ADASYN balancing, reaching 0.94 ROC-AUC on the MSU power-system benchmark.",
    "Medical imaging taught me a lesson about size. A 4-class brain-tumour MRI task does not need a large network; it needs a small one evaluated carefully. The architecture I conceived for that work reaches 96.05% accuracy with roughly 1.46 million parameters. The part I would defend first is not the accuracy but the limitations section: the source collection carries no patient identifiers, so we could not split patient-wise, and we said so rather than letting the number stand unqualified. An inflated figure on a medical task is worse than no figure.",
    "Scarce data came first, in my undergraduate thesis. Bengali has almost no annotated corpora for figurative language, so I built the dataset before the model: 2,649 emoji-aware sentences, released publicly and published at IEEE ICCIT 2025.",
    "Between those papers I spent two years in industry, deploying machine learning on a mobile operator’s live network, which is where I learned what the literature does not report: that most of the difficulty is in monitoring, drift, and the question of who is accountable when the model is wrong. That question is now the one I most want to work on formally.",
  ],
  questions: [
    "How can intrusion detection for cyber-physical systems keep up with new attacks and changing operating conditions without constant manual retraining?",
    "How should anomaly detection on critical infrastructure be audited, not just measured, so that an operator can act on an alert and a regulator can review the decision afterwards?",
    "What does a genuinely leakage-free, reproducible evaluation protocol look like for medical AI models that are small enough to deploy at the point of care?",
  ],
} as const;
