export interface HackathonScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface HackathonMetadataItem {
  label: string;
  value: string;
}

export interface HackathonTeamMember {
  name: string;
  role: string;
}

export interface HackathonCertificateMeta {
  title: string;
  issuer: string;
  issuedDate?: string;
  eventDate?: string;
  certificateId?: string;
  note?: string;
  downloadFilename: string;
}

export interface HackathonEntry {
  id: string;
  number: string;
  slug: string;
  eventName: string;
  projectName: string;
  year: string;
  shortLabel?: string;
  description: string;
  problem: string | null;
  solution: string | null;
  features: string[];
  technicalHighlights?: string[];
  contributions: string | null;
  teamMembers?: HackathonTeamMember[];
  technologies: string[];
  architectureNote?: string;
  metadata?: HackathonMetadataItem[];
  thumbnail: string | null;
  thumbnailFilename: string;
  thumbnailAlt: string;
  screenshots: HackathonScreenshot[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  certificateUrl: string | null;
  certificateType: "image" | "pdf" | null;
  certificateMeta?: HackathonCertificateMeta;
  detailsPending?: boolean;
  pendingNotice?: string;
  accent: "green" | "yellow" | "blue" | "purple" | "red";
}

/**
 * Expected directory for custom 16:9 project thumbnails once supplied.
 * Keeping this centralized lets future uploads drop straight in without
 * touching any UI components.
 */
export const HACKATHON_THUMBNAIL_DIR = "/hackathons/thumbnails";

export const hackathons: HackathonEntry[] = [
  {
    id: "saarthi-sih",
    number: "01",
    slug: "saarthi-sih",
    eventName: "Smart India Hackathon 2026",
    projectName: "SAARTHI",
    year: "2026",
    shortLabel: "SMART EDUCATION",
    description:
      "A centralized scholarship and fellowship management platform designed for Scheduled Tribe students, digitizing the lifecycle from scheme discovery to sanction, disbursement, and tracking.",
    problem:
      "Scholarship and fellowship workflows across discovery, application submission, document scrutiny, eligibility verification, sanctioning, and disbursement are fragmented and difficult to track transparently for both applicants and administrators.",
    solution:
      "SAARTHI centralizes the full scholarship lifecycle with configurable eligibility rules, AI-assisted document verification, deficiency and correction workflows, transparent merit-based selection, sanction order generation, simulated DBT flows, and role-based dashboards with audit trails.",
    features: [
      "Configurable scholarship eligibility and scheme rules",
      "AI-assisted document verification",
      "Document deficiency and correction workflows",
      "Transparent merit-based selection",
      "Sanction order generation",
      "Simulated Direct Benefit Transfer (DBT) workflows",
      "Fellowship lifecycle tracking",
      "Administrative audit trail",
      "Role-based dashboards for applicants, officers, finance personnel, committees, and administrators",
    ],
    contributions:
      "Team-developed hackathon solution built by Team SMRITII (Team ID: 154583) for Problem Statement 26239.",
    metadata: [
      { label: "Team", value: "SMRITII" },
      { label: "Team ID", value: "154583" },
      { label: "Problem Statement", value: "26239" },
      { label: "Category", value: "Software" },
      { label: "Theme", value: "Smart Education" },
    ],
    technologies: [
      "React",
      "TypeScript",
      "Java / Spring Boot (target)",
      "Python / FastAPI",
      "PostgreSQL",
      "Redis",
      "AI Document Processing",
    ],
    architectureNote:
      "The documented architecture includes proposed target components (including Java / Spring Boot); not every architectural component is production-integrated.",
    thumbnail: null,
    thumbnailFilename: "saarthi-sih.png",
    thumbnailAlt:
      "SAARTHI — Smart India Hackathon 2026 centralized scholarship and fellowship platform illustration",
    screenshots: [
      {
        src: "/assets/aistudio/Screenshot_2026-12-25_124412_ffab56fe.png",
        alt: "SAARTHI Scrutiny Command Center dashboard showing application clearance funnel and state-wise Scheduled Tribe applications",
        caption:
          "Scrutiny Command Center — application clearance funnel, state-wise distribution, and review queue metrics.",
      },
    ],
    githubUrl: "https://github.com/nisatsama/saarthi-sih",
    liveDemoUrl: "https://saarthi-sih.nisatsama7547.workers.dev/",
    certificateUrl: null,
    certificateType: null,
    accent: "green",
  },
  {
    id: "swiggy-campus-pods",
    number: "02",
    slug: "swiggy-campus-pods",
    eventName: "Swiggy Food for Thought 2.0",
    projectName: "Swiggy Campus Pods",
    year: "2026",
    shortLabel: "AI GROUP ORDERING",
    description:
      "An AI-assisted campus food discovery and demand-aggregation platform that matches students with compatible food-ordering groups by cuisine, budget, schedule, group size, and pickup location.",
    problem:
      "Students ordering food solo face higher delivery charges and missed group offers, while coordinating orders manually with friends before ordering creates friction.",
    solution:
      "Campus Pods lets students discover or create open food pods and uses AI-powered Smart Match (with a rule-based fallback) to connect compatible orders, pool delivery fees through a shared cart, and split bills transparently.",
    features: [
      "Discover available food pods",
      "Create new food pods",
      "AI-powered Smart Match",
      "Join compatible student groups",
      "Restaurant and menu discovery",
      "Collaborative shared cart",
      "Individual bill splitting",
      "Simulated order receipts",
      "Simulated order lifecycle tracking",
      "Campus activity insights",
    ],
    contributions:
      "Product-oriented, AI-assisted group-ordering solution developed as a working prototype for Swiggy Food for Thought 2.0.",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "Node.js",
      "Express",
      "Google Gemini / GenAI SDK",
      "Browser Local Storage",
    ],
    architectureNote:
      "Working prototype: Gemini-powered matching includes a rule-based fallback, and the Swiggy MCP adapter is architecturally implemented. Live Swiggy ordering and real payment processing are not connected.",
    thumbnail: null,
    thumbnailFilename: "swiggy-campus-pods.png",
    thumbnailAlt:
      "Swiggy Campus Pods — AI-assisted campus food discovery and group ordering illustration",
    screenshots: [
      {
        src: "/assets/aistudio/Screenshot_2026-12-25_124459_33d11753.png",
        alt: "Swiggy Campus Pods landing screen showing pod discovery, open pods summary, and campus demo switcher",
        caption:
          "Campus Pods discovery interface — simulated student demo for pooling delivery charges and splitting bills.",
      },
    ],
    githubUrl: "https://github.com/nisatsama/swiggy-campus-pods",
    liveDemoUrl: "https://swiggy-campus-pods.ai.studio/",
    certificateUrl: null,
    certificateType: null,
    accent: "yellow",
  },
  {
    id: "hazelink",
    number: "03",
    slug: "hazelink",
    eventName: "WeMakeDevs Winter Hacks",
    projectName: "HazeLink",
    year: "2026",
    shortLabel: "CIVIC & EVENT-DRIVEN",
    description:
      "A community-powered transport reliability platform helping commuters navigate winter fog, low visibility, and unpredictable shared transport using an uncertainty-aware status engine.",
    problem:
      "During heavy winter fog and reduced visibility, commuters relying on shared or informal transport cannot trust fixed schedules or sparse GPS coverage and often wait blindly without reliable signal.",
    solution:
      "HazeLink aggregates recent commuter observations at the stop level, applying exponential freshness decay, independent reporter corroboration, and conflict-aware classification—explicitly surfacing UNKNOWN when evidence is insufficient.",
    features: [
      "Community-submitted transport observations",
      "Stop-level transport status monitoring",
      "Freshness-aware observation scoring",
      "Independent reporter corroboration",
      "Conflict-aware status classification",
      "Explicit UNKNOWN status when evidence is insufficient",
      "Explanation of status and evidence strength",
      "Event-driven processing architecture",
    ],
    technicalHighlights: [
      "Deterministic TypeScript status engine",
      "Exponential observation freshness decay",
      "Minimum independent reporter requirements",
      "SQS FIFO ordered event processing",
      "Dead-letter queue support",
      "DynamoDB persistence",
      "EventBridge scheduled stale-data processing",
      "AWS SAM infrastructure as code",
    ],
    contributions: null,
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "AWS Lambda",
      "Amazon API Gateway",
      "Amazon SQS FIFO",
      "DynamoDB",
      "Amazon EventBridge",
      "AWS SAM",
      "Vitest",
    ],
    architectureNote:
      "The AWS infrastructure (SAM, Lambda, API Gateway, SQS FIFO, DynamoDB, EventBridge) is configured and validated; live AWS cloud deployment is currently pending.",
    thumbnail: null,
    thumbnailFilename: "hazelink.png",
    thumbnailAlt:
      "HazeLink — WeMakeDevs Winter Hacks community transport reliability platform illustration",
    screenshots: [
      {
        src: "/assets/aistudio/Screenshot_2026-12-25_134400_755b5a35.png",
        alt: "HazeLink commuter route monitor showing UNKNOWN status with evidence strength and fog delay observation submission",
        caption:
          "Stop-level route monitor — explicitly reports UNKNOWN when only 1 reporter corroborates a fog delay.",
      },
    ],
    githubUrl: "https://github.com/nisatsama/HazeLink",
    liveDemoUrl: "https://hazelink-816029639599.asia-southeast1.run.app/",
    certificateUrl: "/assets/aistudio/Screenshot_2026-12-25_134657_59f32d34.png",
    certificateType: "image",
    certificateMeta: {
      title: "Certificate of Participation",
      issuer: "WeMakeDevs × AWS Builder Center (Bharat Builds Tour — Event 03)",
      eventDate: "17–20 December 2026",
      issuedDate: "21 December 2026",
      certificateId: "VFZ4R8CVX2",
      downloadFilename: "WeMakeDevs-Winter-Hacks-Certificate-Nisat-Sama.png",
    },
    accent: "blue",
  },
  {
    id: "hackerrank-orchestrate",
    number: "04",
    slug: "hackerrank-orchestrate",
    eventName: "HackerRank Orchestrate — December 2026",
    projectName: "HackerRank Orchestrate",
    year: "2026",
    shortLabel: "AI AGENT CHALLENGE",
    description: "Project details are being updated.",
    problem: null,
    solution: null,
    features: [],
    contributions: null,
    technologies: [],
    thumbnail: null,
    thumbnailFilename: "hackerrank-orchestrate.png",
    thumbnailAlt:
      "HackerRank Orchestrate — December 2026 project illustration",
    screenshots: [],
    githubUrl:
      "https://github.com/nisatsama/hackerrank-orchestrate-december26-standalone",
    liveDemoUrl: null,
    certificateUrl: "/assets/aistudio/Screenshot_2026-12-25_134801_c077eb13.png",
    certificateType: "image",
    certificateMeta: {
      title: "Certificate of Achievement",
      issuer: "HackerRank",
      eventDate: "December 2026",
      note: "Verified participation in building and deploying an AI agent (Final Rank #2161 / 4,459 as printed on certificate).",
      downloadFilename: "HackerRank-Orchestrate-Dec-2026-Certificate-Nisat-Sama.png",
    },
    detailsPending: true,
    pendingNotice:
      "Repository details could not be verified yet. Description, features, technology stack, and individual responsibilities are intentionally left unpopulated until confirmed.",
    accent: "green",
  },
  {
    id: "gst-reconcile-ai",
    number: "05",
    slug: "gst-reconcile-ai",
    eventName: "Google Buildathon",
    projectName: "GST Reconcile AI",
    year: "2026",
    shortLabel: "FINANCIAL COMPLIANCE",
    description:
      "An AI-assisted GST reconciliation and compliance intelligence platform reducing manual effort in comparing purchase registers and GSTR-2B records.",
    problem:
      "Finance and compliance teams spend heavy manual effort reconciling spreadsheet purchase registers against GSTR-2B statements, catching missing or duplicate invoices, and explaining ITC discrepancies.",
    solution:
      "GST Reconcile AI turns spreadsheet-heavy reconciliation workflows into structured, intelligent analysis covering invoice extraction, exact and potential matching, discrepancy explanations, and risk prioritization.",
    features: [
      "GST document processing",
      "Invoice data extraction and normalization",
      "Purchase register and GSTR-2B reconciliation",
      "Exact and potential invoice matching",
      "Missing invoice detection",
      "Duplicate invoice detection",
      "ITC discrepancy analysis",
      "AI-generated explanations for reconciliation mismatches",
      "Risk prioritization",
      "GST reconciliation dashboards",
      "Actionable reports and recommendations",
    ],
    contributions:
      "Hackathon-built AI-assisted financial compliance solution developed for Google Buildathon.",
    technologies: [
      "React (intended)",
      "TypeScript (intended)",
      "Java / Spring Boot (intended)",
      "PostgreSQL (intended)",
      "Gemini (intended)",
      "OCR (intended)",
      "JWT (intended)",
    ],
    architectureNote:
      "The repository documentation describes React, TypeScript, Java/Spring Boot, PostgreSQL, Gemini, OCR, and JWT as its intended architecture; unverified architecture components are not claimed as fully implemented.",
    thumbnail: null,
    thumbnailFilename: "gst-reconcile-ai.png",
    thumbnailAlt:
      "GST Reconcile AI — Google Buildathon reconciliation and compliance platform illustration",
    screenshots: [
      {
        src: "/assets/aistudio/Screenshot_2026-12-25_134534_9e4d7c33.png",
        alt: "GST Reconcile AI operations dashboard displaying reconciliation trends and exception distribution",
        caption:
          "GST Reconciliation Operations — 3-way compliance overview, matched vs unmatched trends, and exception breakdown.",
      },
    ],
    githubUrl: "https://github.com/nisatsama/GST_Reconcile_AI",
    liveDemoUrl: "https://gst-reconcile-ai.ai.studio/",
    certificateUrl: null,
    certificateType: null,
    accent: "purple",
  },
  {
    id: "threatlens-hackmatrix",
    number: "06",
    slug: "threatlens",
    eventName: "HackMatrix '26",
    projectName: "ThreatLens",
    year: "2026",
    shortLabel: "CYBERSECURITY",
    description:
      "An explainable cybersecurity and phishing detection platform that evaluates submitted URLs across five independent security pillars and returns a unified 0–100 risk score.",
    problem:
      "Single-signal phishing filters produce opaque verdicts that leave users and security analysts unsure why a URL was flagged as dangerous or safe.",
    solution:
      "ThreatLens aggregates ML phishing classification, lexical URL analysis, TLS/SSL certificate validation, HTTP security-header inspection, and threat-intelligence matching into transparent Safe, Suspicious, or Phishing reports.",
    features: [
      "Unified 0–100 risk scoring",
      "Safe, Suspicious, and Phishing classifications",
      "Ensemble machine-learning detection (Random Forest & character n-gram Logistic Regression)",
      "Lexical and structural URL analysis",
      "TLS/SSL certificate validation",
      "HTTP security-header inspection",
      "Threat-intelligence matching",
      "Explainable detection signals",
      "Detailed phishing inspection reports",
      "Security dashboard and scan history",
    ],
    contributions: "Full-Stack / Backend / Security Analysis.",
    teamMembers: [
      { name: "Nisat Sama", role: "Full-Stack / Backend / Security Analysis" },
      { name: "Krishnendu", role: "AI / Machine Learning Architecture" },
      { name: "Harshit & Sabita", role: "Frontend UI / UX and Visualizations" },
    ],
    metadata: [
      { label: "Team", value: "Taken 4" },
      { label: "Organizers", value: "MLH (in association with ACM)" },
      { label: "Venue", value: "Adamas University" },
      { label: "Date", value: "11 November 2026" },
    ],
    technologies: [
      "React 19",
      "Vite",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Python",
      "FastAPI",
      "scikit-learn",
      "JWT Authentication",
    ],
    thumbnail: null,
    thumbnailFilename: "threatlens-hackmatrix.png",
    thumbnailAlt:
      "ThreatLens — HackMatrix '26 explainable phishing detection platform illustration",
    screenshots: [
      {
        src: "/assets/aistudio/Screenshot_2026-12-25_134550_c6d6e3ed.png",
        alt: "ThreatLens.io URL audit interface highlighting lexical, TLS cryptography, header hygiene, and threat feed engines",
        caption:
          "ThreatLens.io scanner — multi-pillar URL inspection across lexical signals, TLS, security headers, and threat feeds.",
      },
    ],
    githubUrl: "https://github.com/SAGETOAD-source/hackmatrix-26",
    liveDemoUrl: "https://hackmatrix-26.vercel.app/",
    certificateUrl: "/assets/aistudio/Screenshot_2026-12-25_134943_8b1f339c.png",
    certificateType: "image",
    certificateMeta: {
      title: "Certificate of Appreciation",
      issuer: "MLH (in association with ACM) · Adamas University",
      eventDate: "11 November 2026",
      note: "Team: Taken 4 · HackMatrix '26",
      downloadFilename: "HackMatrix-26-Certificate-Nisat-Sama.png",
    },
    accent: "red",
  },
  {
    id: "linezero",
    number: "07",
    slug: "linezero",
    eventName: "Coding Ninjas × Google Vibe2Ship Hackathon",
    projectName: "LineZero",
    year: "2026",
    shortLabel: "AI PRODUCTIVITY",
    description:
      "An AI-powered smart productivity assistant (ZeroLine) built with React, Node.js, Express, MongoDB, and Google Gemini API to help users prioritize tasks, plan schedules, and manage deadlines.",
    problem:
      "Students and professionals juggling overlapping deadlines struggle with manual task prioritization, last-minute stress, and fragmented planning across calendars, notes, and focus timers.",
    solution:
      "LineZero combines Eisenhower Matrix task prioritization, AI-generated daily schedules, subtask breakdown, a Pomodoro focus timer, deadline reminders with voice alerts, and calendar (.ics) exports powered by Google Gemini AI.",
    features: [
      "AI task prioritization using the Eisenhower Matrix",
      "AI-generated daily schedules and automatic subtask breakdown",
      "Smart planner dashboard with task categorization (Learning, Work, Personal, Fitness, Others)",
      "Smart Notes workspace, goal & habit tracker, and streak monitoring",
      "Context-aware deadline reminders with 30/15/5-minute voice alerts",
      "Export schedules as .ics files for Google Calendar and Apple Calendar",
      "Built-in Pomodoro focus timer and workload analytics",
      "Voice-enabled AI assistant with natural language interaction",
    ],
    contributions: null,
    technologies: [
      "React.js",
      "JavaScript (ES6+)",
      "CSS3",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Gemini API",
      "Google Cloud Run",
    ],
    architectureNote:
      "Repository README describes deployment on Google Cloud Run; the live demo link is omitted because the documented endpoint currently returns HTTP 404.",
    thumbnail: null,
    thumbnailFilename: "linezero.png",
    thumbnailAlt:
      "LineZero — AI-powered smart productivity assistant hackathon project",
    screenshots: [],
    githubUrl: "https://github.com/nisatsama/LineZero",
    liveDemoUrl: null,
    certificateUrl: "/assets/aistudio/Screenshot_2026-12-26_103953_71ef6652.png",
    certificateType: "image",
    certificateMeta: {
      title: "Certificate of Participation",
      issuer: "Coding Ninjas × Google for Developers (Platform Partner: BlockseBlock)",
      note: "Vibe2Ship – India's Biggest Vibe Coding Hackathon",
      downloadFilename: "Vibe2Ship-CodingNinjas-Google-Certificate-Nisat-Sama.png",
    },
    accent: "blue",
  },
  {
    id: "audio-call-detector",
    number: "08",
    slug: "audio-call-detector",
    eventName: "HCL GUVI India AI Impact Buildathon",
    projectName: "Audio Call Detector",
    year: "2026",
    shortLabel: "AUDIO DETECTION",
    description:
      "Developed an audio call detection solution that detects calls from audio input.",
    problem: null,
    solution: null,
    features: [
      "Audio-based call detection from supplied audio input",
    ],
    contributions: null,
    technologies: [],
    thumbnail: null,
    thumbnailFilename: "audio-call-detector.png",
    thumbnailAlt:
      "Audio Call Detector — hackathon project detecting calls from audio input",
    screenshots: [],
    githubUrl: null,
    liveDemoUrl: null,
    certificateUrl: "/assets/aistudio/Screenshot_2026-12-26_110102_af8d8528.png",
    certificateType: "image",
    certificateMeta: {
      title: "Certificate of Participation",
      issuer: "HCL GUVI · India AI Impact Summit 2026",
      issuedDate: "16 February 2026",
      note: "India AI Impact Buildathon — 40,000+ participants across India (as printed on certificate)",
      downloadFilename: "India-AI-Impact-Buildathon-Certificate-Nisat-Sama.png",
    },
    accent: "purple",
  },
];
