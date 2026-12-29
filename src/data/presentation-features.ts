import { type EngineeringBranch } from "@/types";

/* ──────────────────────────────────────────────────────────────
 * Feature 1: Career Simulation ("Try a job before you choose it")
 * ────────────────────────────────────────────────────────────── */
export interface SimulationOption {
  id: string;
  label: string;
  isOptimal: boolean;
  feedback: string;
  strengthTrait: string;
}

export interface SimulationTask {
  id: string;
  prompt: string;
  context: string;
  options: SimulationOption[];
}

export interface CareerSimulation {
  id: string;
  careerId: string;
  roleTitle: string;
  branch: EngineeringBranch;
  durationLabel: string;
  tagline: string;
  accent: "primary" | "cyan" | "violet" | "success" | "warning";
  skillsTested: string[];
  tasks: SimulationTask[];
}

export const CAREER_SIMULATIONS: readonly CareerSimulation[] = [
  {
    id: "sim-vlsi",
    careerId: "vlsi-design-engineer",
    roleTitle: "VLSI & Chip Design",
    branch: "ECE",
    durationLabel: "3 min",
    tagline: "Debug timing violations & RTL logic like a silicon engineer.",
    accent: "cyan",
    skillsTested: ["Digital Electronics", "Verilog", "VLSI"],
    tasks: [
      {
        id: "vlsi-t1",
        prompt: "Your synthesized flip-flop path has a -0.4 ns setup time violation at 500 MHz. What is your first targeted fix?",
        context: "Static Timing Analysis (STA) report shows a deep combinational adder chain between two registers.",
        options: [
          {
            id: "a",
            label: "Insert a pipeline register to split the critical combinational path",
            isOptimal: true,
            feedback: "Spot on! Pipelining cuts critical-path delay nearly in half while preserving throughput at 500 MHz.",
            strengthTrait: "Timing Closure & Microarchitecture",
          },
          {
            id: "b",
            label: "Increase the clock frequency to 600 MHz",
            isOptimal: false,
            feedback: "Increasing frequency shrinks the clock period, making the setup violation worse.",
            strengthTrait: "Clock Domain Intuition",
          },
          {
            id: "c",
            label: "Remove the testbench assertions so synthesis ignores it",
            isOptimal: false,
            feedback: "Assertions only check simulation correctness; real silicon will still fail setup timing.",
            strengthTrait: "Verification Discipline",
          },
        ],
      },
      {
        id: "vlsi-t2",
        prompt: "You want to describe a synchronous reset D-flip-flop in Verilog. Which always block is best practice?",
        context: "Preparing synthesizable RTL for FPGA/ASIC sign-off.",
        options: [
          {
            id: "a",
            label: "always @(posedge clk) with non-blocking (<=) assignments",
            isOptimal: true,
            feedback: "Correct! Non-blocking assignments prevent race conditions in sequential logic and model edge-triggered flops cleanly.",
            strengthTrait: "RTL Coding Standards",
          },
          {
            id: "b",
            label: "always @(*) with blocking (=) assignments and latch inference",
            isOptimal: false,
            feedback: "Combinational blocks cannot model an edge-triggered flip-flop cleanly and unintentional latches cause timing headaches.",
            strengthTrait: "Sequential vs Combinational Thinking",
          },
          {
            id: "c",
            label: "initial block with #10 delay statements",
            isOptimal: false,
            feedback: "Time delays (#10) are for testbenches, not synthesizable silicon hardware.",
            strengthTrait: "Synthesis Awareness",
          },
        ],
      },
    ],
  },
  {
    id: "sim-cloud",
    careerId: "cloud-engineer",
    roleTitle: "Cloud & DevOps Engineer",
    branch: "IT",
    durationLabel: "3 min",
    tagline: "Keep a high-traffic app fast, secure, and always online.",
    accent: "primary",
    skillsTested: ["Cloud Computing", "Operating Systems", "Cybersecurity"],
    tasks: [
      {
        id: "cloud-t1",
        prompt: "Traffic spikes 10x during college result day and a single server crashes at 100% CPU. What architecture solves this permanently?",
        context: "A Node.js API serving student result lookups behind one VM.",
        options: [
          {
            id: "a",
            label: "Load balancer + auto-scaling stateless containers + Redis caching",
            isOptimal: true,
            feedback: "Excellent! Horizontal auto-scaling handles bursts automatically, and caching cuts database load dramatically.",
            strengthTrait: "Scalable Cloud Architecture",
          },
          {
            id: "b",
            label: "Keep one server and ask students to refresh manually every minute",
            isOptimal: false,
            feedback: "Manual retries create a retry storm and leave a single point of failure.",
            strengthTrait: "Reliability Engineering",
          },
          {
            id: "c",
            label: "Expose the database directly to the browser to skip the API server",
            isOptimal: false,
            feedback: "Direct DB exposure is a critical security vulnerability and won't solve connection overload.",
            strengthTrait: "Security-First Design",
          },
        ],
      },
      {
        id: "cloud-t2",
        prompt: "A teammate accidentally committed an AWS secret key to GitHub. What should you do first?",
        context: "Incident response during a team deployment.",
        options: [
          {
            id: "a",
            label: "Immediately revoke/rotate the key in IAM, then clean git history",
            isOptimal: true,
            feedback: "Right move! Bots scan public repos within seconds, so rotating the key stops unauthorized access immediately.",
            strengthTrait: "Cloud Incident Response",
          },
          {
            id: "b",
            label: "Delete the line in a new commit and keep using the same key",
            isOptimal: false,
            feedback: "The old key remains readable forever in git commit history.",
            strengthTrait: "Git Security Hygiene",
          },
          {
            id: "c",
            label: "Rename the variable from AWS_KEY to MY_KEY",
            isOptimal: false,
            feedback: "Renaming does not invalidate the leaked credential.",
            strengthTrait: "Secrets Management",
          },
        ],
      },
    ],
  },
  {
    id: "sim-aiml",
    careerId: "ai-engineer",
    roleTitle: "AI / ML Engineer",
    branch: "IT",
    durationLabel: "3 min",
    tagline: "Diagnose overfitting, bias, and real-world ML deployment issues.",
    accent: "violet",
    skillsTested: ["Python", "Machine Learning", "Data Science"],
    tasks: [
      {
        id: "ai-t1",
        prompt: "Your spam classifier hits 99.4% accuracy on training data but only 71% on unseen test emails. What is happening?",
        context: "Using a very deep decision tree with default parameters on 2,000 emails.",
        options: [
          {
            id: "a",
            label: "Overfitting — apply regularization/pruning, cross-validation, and more data",
            isOptimal: true,
            feedback: "Nailed it! High train vs low test accuracy is classic overfitting. Simplifying the model and validating properly restores generalization.",
            strengthTrait: "Model Diagnostics",
          },
          {
            id: "b",
            label: "Underfitting — make the decision tree even deeper",
            isOptimal: false,
            feedback: "Underfitting shows poor accuracy on both training and test data. Going deeper will worsen overfitting.",
            strengthTrait: "Bias-Variance Tradeoff",
          },
          {
            id: "c",
            label: "Evaluate accuracy on the training set only before shipping",
            isOptimal: false,
            feedback: "Never report training accuracy as production performance.",
            strengthTrait: "Evaluation Rigor",
          },
        ],
      },
      {
        id: "ai-t2",
        prompt: "In a rare disease detector (only 1% positive cases), a dummy model predicts 'negative' for everyone and gets 99% accuracy. Which metric should you switch to?",
        context: "Imbalanced binary classification dataset.",
        options: [
          {
            id: "a",
            label: "Precision, Recall, F1-score, and PR-AUC",
            isOptimal: true,
            feedback: "Great judgment! Accuracy hides class imbalance; Recall and F1 directly measure whether positive cases are caught.",
            strengthTrait: "Metric Selection",
          },
          {
            id: "b",
            label: "Keep using raw accuracy because 99% sounds great",
            isOptimal: false,
            feedback: "99% accuracy while missing 100% of sick patients is dangerously misleading.",
            strengthTrait: "Domain Critical Thinking",
          },
          {
            id: "c",
            label: "Mean Squared Error (MSE) on labels",
            isOptimal: false,
            feedback: "MSE is primarily a regression metric, not the best indicator for rare-event detection.",
            strengthTrait: "Statistical Foundations",
          },
        ],
      },
    ],
  },
  {
    id: "sim-embedded",
    careerId: "embedded-systems-engineer",
    roleTitle: "Embedded Systems & IoT",
    branch: "ECE",
    durationLabel: "3 min",
    tagline: "Build low-power, reliable firmware for real-world hardware.",
    accent: "success",
    skillsTested: ["Embedded C", "Microcontrollers", "IoT"],
    tasks: [
      {
        id: "emb-t1",
        prompt: "An ESP32 temperature sensor running on a coin battery must last 6 months instead of 2 days. What firmware change saves the most power?",
        context: "Currently sending readings over Wi-Fi every 200 ms inside a busy while(1) loop.",
        options: [
          {
            id: "a",
            label: "Enter deep sleep between readings, transmit every few minutes, and batch data",
            isOptimal: true,
            feedback: "Spot on! Wi-Fi radios consume tens of milliamps; deep sleep drops current to microamps, extending battery life dramatically.",
            strengthTrait: "Low-Power Firmware Design",
          },
          {
            id: "b",
            label: "Use a delay(200) loop while keeping Wi-Fi continuously active",
            isOptimal: false,
            feedback: "Busy delays leave the CPU and Wi-Fi radio powered on continuously.",
            strengthTrait: "Power Profiling",
          },
          {
            id: "c",
            label: "Increase the CPU clock speed from 80 MHz to 240 MHz permanently",
            isOptimal: false,
            feedback: "Running at higher clock speed continuously increases dynamic power draw.",
            strengthTrait: "Hardware-Software Co-design",
          },
        ],
      },
      {
        id: "emb-t2",
        prompt: "A flag updated inside an Interrupt Service Routine (ISR) is never seen changing in main(). Which C keyword fixes the compiler optimization bug?",
        context: "Writing bare-metal Embedded C with -O2 optimization enabled.",
        options: [
          {
            id: "a",
            label: "volatile",
            isOptimal: true,
            feedback: "Correct! `volatile` tells the compiler the variable can change asynchronously outside the normal program flow, forcing fresh memory reads.",
            strengthTrait: "Embedded C Mastery",
          },
          {
            id: "b",
            label: "const",
            isOptimal: false,
            feedback: "`const` marks the variable read-only and won't solve stale register caching.",
            strengthTrait: "Memory Qualifier Precision",
          },
          {
            id: "c",
            label: "register",
            isOptimal: false,
            feedback: "Hinting register storage actually makes sharing with an ISR harder.",
            strengthTrait: "Compiler Behavior",
          },
        ],
      },
    ],
  },
];

/* ──────────────────────────────────────────────────────────────
 * Feature 2 & Live Demo: Voice-Based AI Mock Interview
 * ────────────────────────────────────────────────────────────── */
export interface InterviewQuestion {
  id: string;
  question: string;
  keywords: string[];
  idealTip: string;
  sampleAnswer: string;
}

export interface MockInterviewRole {
  id: string;
  label: string;
  branch: EngineeringBranch;
  description: string;
  questions: InterviewQuestion[];
}

export const MOCK_INTERVIEW_ROLES: readonly MockInterviewRole[] = [
  {
    id: "ai-ml",
    label: "AI / ML",
    branch: "IT",
    description: "Machine learning concepts, overfitting, metrics, and Python workflows.",
    questions: [
      {
        id: "aiml-q1",
        question: "What is overfitting in machine learning, and how do you prevent it?",
        keywords: ["memorize", "training", "generalize", "regularization", "dropout", "cross-validation", "more data", "test", "prune"],
        idealTip: "Define overfitting (high train accuracy, poor test accuracy) and mention at least two fixes like regularization, cross-validation, dropout, or more data.",
        sampleAnswer: "Overfitting happens when a model memorizes noise in the training data and fails to generalize to unseen test data. We prevent it with regularization, cross-validation, dropout, early stopping, or collecting more data.",
      },
      {
        id: "aiml-q2",
        question: "Why is accuracy alone misleading on imbalanced datasets? Which metrics do you use instead?",
        keywords: ["precision", "recall", "f1", "roc", "auc", "confusion", "minority", "imbalance", "false negative"],
        idealTip: "Give a quick example (like fraud or disease detection) and name Precision, Recall, F1-score, or AUC.",
        sampleAnswer: "If 99% of cases are negative, predicting negative always gives 99% accuracy while missing every positive case. Precision, Recall, F1-score, and ROC/PR-AUC properly evaluate the minority class.",
      },
      {
        id: "aiml-q3",
        question: "Explain the difference between supervised and unsupervised learning with an example of each.",
        keywords: ["labeled", "unlabeled", "classification", "regression", "clustering", "kmeans", "pca", "spam", "target"],
        idealTip: "Contrast labeled vs unlabeled data and cite concrete algorithms like classification/regression vs K-Means clustering/PCA.",
        sampleAnswer: "Supervised learning uses labeled input-output pairs for tasks like classification and regression, such as spam detection. Unsupervised learning finds hidden structure in unlabeled data using clustering like K-Means or dimensionality reduction like PCA.",
      },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    branch: "IT",
    description: "Scaling, containers, CI/CD, APIs, and cloud security basics.",
    questions: [
      {
        id: "cloud-q1",
        question: "What is the difference between horizontal scaling and vertical scaling in the cloud?",
        keywords: ["instances", "servers", "cpu", "ram", "load balancer", "auto-scaling", "machine", "horizontal", "vertical", "scale"],
        idealTip: "Vertical = bigger single server (CPU/RAM); Horizontal = more servers behind a load balancer with auto-scaling.",
        sampleAnswer: "Vertical scaling upgrades a single server with more CPU or RAM. Horizontal scaling adds more instances behind a load balancer with auto-scaling, offering better fault tolerance and virtually unlimited growth.",
      },
      {
        id: "cloud-q2",
        question: "Why do teams use Docker containers when deploying web applications?",
        keywords: ["consistent", "environment", "isolated", "lightweight", "image", "dependencies", "portable", "kubernetes", "vm"],
        idealTip: "Highlight packaging code + dependencies together, avoiding 'works on my machine', and being lighter than virtual machines.",
        sampleAnswer: "Docker packages an application with all its dependencies into a lightweight, isolated container image. This guarantees consistent behavior across laptop, staging, and cloud environments while starting faster than virtual machines.",
      },
      {
        id: "cloud-q3",
        question: "What is CI/CD and how does it help engineering teams ship reliably?",
        keywords: ["automated", "build", "test", "deploy", "pipeline", "integration", "delivery", "bugs", "github", "continuous"],
        idealTip: "Break down CI (automated build & tests on every commit) and CD (automated release/deployment pipeline).",
        sampleAnswer: "Continuous Integration automatically builds and tests code whenever developers push to GitHub, catching bugs early. Continuous Delivery or Deployment automates releasing verified builds to production safely and frequently.",
      },
    ],
  },
  {
    id: "vlsi",
    label: "VLSI",
    branch: "ECE",
    description: "Digital design, setup/hold timing, Verilog, and CMOS fundamentals.",
    questions: [
      {
        id: "vlsi-q1",
        question: "Explain setup time and hold time in a flip-flop.",
        keywords: ["before", "after", "clock", "edge", "stable", "data", "metastability", "violation", "register"],
        idealTip: "Clearly state setup = stable BEFORE clock edge, hold = stable AFTER clock edge, and mention metastability when violated.",
        sampleAnswer: "Setup time is the minimum time data must remain stable before the active clock edge, and hold time is the minimum time it must stay stable after the clock edge. Violating either can cause metastability and incorrect latching.",
      },
      {
        id: "vlsi-q2",
        question: "What is the difference between blocking and non-blocking assignments in Verilog?",
        keywords: ["sequential", "combinational", "order", "parallel", "flip-flop", "race", "always", "=", "<="],
        idealTip: "Mention `=` (blocking) executes sequentially for combinational logic, while `<=` (non-blocking) updates together for sequential flip-flops.",
        sampleAnswer: "Blocking assignments (=) execute immediately in order and are used for combinational logic. Non-blocking assignments (<=) schedule updates at the end of the time step and are used for sequential clock-triggered flip-flops to avoid race conditions.",
      },
      {
        id: "vlsi-q3",
        question: "Why does dynamic power consumption matter in modern CMOS chips?",
        keywords: ["switching", "capacitance", "voltage", "frequency", "heat", "battery", "clock", "gating", "low power"],
        idealTip: "Mention the formula P = alpha * C * V^2 * f and a mitigation like clock gating or lowering supply voltage.",
        sampleAnswer: "Dynamic power is proportional to switching activity, capacitance, voltage squared, and clock frequency. High power causes overheating and drains batteries, so engineers reduce it with voltage scaling, clock gating, and power gating.",
      },
    ],
  },
  {
    id: "embedded",
    label: "Embedded / IoT",
    branch: "ECE",
    description: "Microcontrollers, protocols (I2C/SPI/UART/MQTT), interrupts, and firmware.",
    questions: [
      {
        id: "emb-q1",
        question: "Compare UART, SPI, and I2C communication protocols used with microcontrollers.",
        keywords: ["wires", "clock", "master", "slave", "address", "duplex", "speed", "synchronous", "asynchronous", "baud"],
        idealTip: "Compare wire count, speed, synchronous vs asynchronous, and multi-device addressing.",
        sampleAnswer: "UART is asynchronous with two wires (TX/RX) and baud rate matching. I2C is synchronous with two shared wires (SDA/SCL) supporting many addressed slave devices. SPI is fastest with separate clock, MOSI, MISO, and chip-select lines.",
      },
      {
        id: "emb-q2",
        question: "What is an interrupt, and why is it better than polling?",
        keywords: ["cpu", "event", "isr", "power", "latency", "sleep", "response", "busy", "efficient", "hardware"],
        idealTip: "Explain that polling wastes CPU cycles checking repeatedly, while interrupts wake the CPU only when an event occurs.",
        sampleAnswer: "An interrupt pauses normal execution and jumps to an Interrupt Service Routine immediately when a hardware event occurs. It is better than polling because it saves CPU cycles, lowers power usage, and gives faster response times.",
      },
      {
        id: "emb-q3",
        question: "Why is MQTT widely used in IoT systems instead of HTTP?",
        keywords: ["lightweight", "publish", "subscribe", "broker", "bandwidth", "battery", "header", "topic", "sensor"],
        idealTip: "Highlight lightweight packets, publish-subscribe broker model, and low bandwidth/power footprint.",
        sampleAnswer: "MQTT is a lightweight publish-subscribe protocol using a broker and topics. Its tiny header overhead saves bandwidth and battery on resource-constrained sensors compared to bulky HTTP request-response polling.",
      },
    ],
  },
];

/* ──────────────────────────────────────────────────────────────
 * Feature 3: Resume Upload & Analyzer (Sample Resumes)
 * ────────────────────────────────────────────────────────────── */
export interface SampleResume {
  id: string;
  label: string;
  branch: EngineeringBranch;
  text: string;
}

export const SAMPLE_RESUMES: readonly SampleResume[] = [
  {
    id: "sample-ece",
    label: "Sample ECE + AI Resume",
    branch: "ECE",
    text: `K. Srikavya — B.Tech Electronics & Communication Engineering (CGPA: 8.6)
Skills: Python, Embedded C, Microcontrollers, ESP32, Digital Electronics, IoT, Signal Processing, MATLAB, Machine Learning, SQL, Git
Projects:
- Smart Campus Energy Monitor using ESP32, MQTT, IoT sensors, and Python analytics dashboard
- Speech Denoising Filter implemented in MATLAB using DSP Signal Processing FFT pipelines
- Automated Attendance System using Python and Machine Learning computer vision
Certifications: NPTEL Embedded Systems Design, Coursera Machine Learning Specialization`,
  },
  {
    id: "sample-it",
    label: "Sample IT Full-Stack & Cloud Resume",
    branch: "IT",
    text: `J. Varshini — B.Tech Information Technology (CGPA: 8.9)
Skills: JavaScript, React, Python, Java, SQL, Data Structures, Cloud Computing, Operating Systems, Cybersecurity, Git
Projects:
- Student Placement Portal built with React, JavaScript, REST APIs, and SQL database
- Serverless Event Tracker deployed on Cloud Computing containers with CI/CD automation
- Network Anomaly Detector written in Python applying Cybersecurity log analysis
Certifications: AWS Cloud Practitioner Essentials, Meta Front-End Developer Certificate`,
  },
];

/* ──────────────────────────────────────────────────────────────
 * Feature 4: Internship Alerts ("Openings that fit your skills")
 * ────────────────────────────────────────────────────────────── */
export interface InternshipListing {
  id: string;
  role: string;
  company: string;
  branch: EngineeringBranch | "Hybrid";
  location: string;
  mode: "Remote" | "Hybrid" | "On-site";
  stipend: string;
  deadline: string;
  duration: string;
  requiredSkillIds: string[];
  description: string;
  applyHint: string;
}

export const INTERNSHIP_LISTINGS: readonly InternshipListing[] = [
  {
    id: "int-1",
    role: "AI / ML Engineering Intern",
    company: "NovaMind Labs",
    branch: "IT",
    location: "Hyderabad",
    mode: "Hybrid",
    stipend: "₹25,000 / mo",
    deadline: "15 Jan 2027",
    duration: "3 months",
    requiredSkillIds: ["python", "machine-learning", "data-science", "sql"],
    description: "Build and evaluate NLP classification pipelines and student analytics dashboards alongside senior ML engineers.",
    applyHint: "Highlight 1–2 Python ML projects with clear evaluation metrics.",
  },
  {
    id: "int-2",
    role: "Embedded Firmware Intern (IoT)",
    company: "VoltEdge Systems",
    branch: "ECE",
    location: "Bengaluru",
    mode: "On-site",
    stipend: "₹22,000 / mo",
    deadline: "20 Jan 2027",
    duration: "6 months",
    requiredSkillIds: ["embedded-c", "microcontrollers", "iot", "c"],
    description: "Develop low-power STM32/ESP32 firmware with MQTT telemetry and BLE diagnostics for smart metering hardware.",
    applyHint: "Include GitHub links or photos of your sensor/microcontroller builds.",
  },
  {
    id: "int-3",
    role: "VLSI RTL Design & Verification Intern",
    company: "SiliconCraft Semiconductors",
    branch: "ECE",
    location: "Hyderabad",
    mode: "On-site",
    stipend: "₹30,000 / mo",
    deadline: "10 Jan 2027",
    duration: "6 months",
    requiredSkillIds: ["digital-electronics", "verilog", "vlsi"],
    description: "Write synthesizable Verilog modules, testbenches, and assist with static timing checks on next-gen SoC blocks.",
    applyHint: "Revise FSM design, setup/hold timing, and non-blocking Verilog rules.",
  },
  {
    id: "int-4",
    role: "Full-Stack Web Developer Intern",
    company: "BrightLoop Technologies",
    branch: "IT",
    location: "Remote",
    mode: "Remote",
    stipend: "₹18,000 / mo",
    deadline: "28 Jan 2027",
    duration: "3 months",
    requiredSkillIds: ["javascript", "react", "sql", "data-structures"],
    description: "Ship responsive React features, integrate REST APIs, and optimize SQL queries for a SaaS learning platform.",
    applyHint: "Attach a live deployed demo link of your React project.",
  },
  {
    id: "int-5",
    role: "Cloud & DevOps Intern",
    company: "SkyGrid Infrastructure",
    branch: "IT",
    location: "Pune",
    mode: "Hybrid",
    stipend: "₹24,000 / mo",
    deadline: "22 Jan 2027",
    duration: "4 months",
    requiredSkillIds: ["cloud-computing", "operating-systems", "python"],
    description: "Automate CI/CD deployment workflows, Dockerize microservices, and build monitoring alerts.",
    applyHint: "Show familiarity with Linux commands, GitHub Actions, and containers.",
  },
  {
    id: "int-6",
    role: "DSP & Signal Processing Intern",
    company: "WavePulse Telecom",
    branch: "ECE",
    location: "Chennai",
    mode: "Hybrid",
    stipend: "₹20,000 / mo",
    deadline: "02 Feb 2027",
    duration: "4 months",
    requiredSkillIds: ["signal-processing", "matlab", "communication-systems", "python"],
    description: "Prototype FFT filters, noise cancellation models, and wireless link simulations for 5G testbeds.",
    applyHint: "Emphasize Signals & Systems coursework and MATLAB/Python simulations.",
  },
  {
    id: "int-7",
    role: "Edge AI & Robotics Intern",
    company: "AeroBotix Studio",
    branch: "Hybrid",
    location: "Bengaluru",
    mode: "On-site",
    stipend: "₹28,000 / mo",
    deadline: "18 Jan 2027",
    duration: "6 months",
    requiredSkillIds: ["python", "cpp", "robotics", "machine-learning", "iot"],
    description: "Combine sensor fusion with lightweight ML inference on edge boards for autonomous indoor robots.",
    applyHint: "Ideal for ECE + IT hybrid students with robotics or computer vision demos.",
  },
  {
    id: "int-8",
    role: "Cybersecurity Analyst Intern",
    company: "ShieldNet Defense",
    branch: "IT",
    location: "Remote",
    mode: "Remote",
    stipend: "₹20,000 / mo",
    deadline: "30 Jan 2027",
    duration: "3 months",
    requiredSkillIds: ["cybersecurity", "operating-systems", "python"],
    description: "Assist with vulnerability assessments, OWASP web checks, and automated log triage scripts.",
    applyHint: "Mention CTF participation, TryHackMe labs, or networking projects.",
  },
];

/* ──────────────────────────────────────────────────────────────
 * Feature 5: Skill Badges ("Show skills you have proved")
 * ────────────────────────────────────────────────────────────── */
export interface BadgeQuizQuestion {
  q: string;
  options: string[];
  answerIndex: number;
}

export interface SkillBadgeTest {
  id: string;
  skillId: string;
  title: string;
  branch: EngineeringBranch;
  level: "Foundation" | "Core" | "Applied";
  accent: "primary" | "cyan" | "violet" | "success" | "warning";
  description: string;
  passPercent: number;
  questions: BadgeQuizQuestion[];
}

export const SKILL_BADGE_TESTS: readonly SkillBadgeTest[] = [
  {
    id: "badge-python",
    skillId: "python",
    title: "Python Essentials",
    branch: "IT",
    level: "Foundation",
    accent: "primary",
    description: "Prove core fluency in Python data structures, complexity, and functions.",
    passPercent: 75,
    questions: [
      { q: "Which Python data structure is immutable?", options: ["List", "Dictionary", "Tuple", "Set"], answerIndex: 2 },
      { q: "What is the average time complexity of a dictionary key lookup?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answerIndex: 2 },
      { q: "Which keyword creates a generator function in Python?", options: ["return", "yield", "async", "lambda"], answerIndex: 1 },
      { q: "What does `[x*2 for x in range(3)]` produce?", options: ["[0, 2, 4]", "[2, 4, 6]", "[0, 1, 2]", "[1, 2, 3]"], answerIndex: 0 },
    ],
  },
  {
    id: "badge-ml",
    skillId: "machine-learning",
    title: "Machine Learning Core",
    branch: "IT",
    level: "Applied",
    accent: "violet",
    description: "Validate understanding of overfitting, validation splits, and evaluation metrics.",
    passPercent: 75,
    questions: [
      { q: "Which issue occurs when training accuracy is 99% but test accuracy is 68%?", options: ["Underfitting", "Overfitting", "Data scaling", "Normalization"], answerIndex: 1 },
      { q: "Which metric best measures missed positive cases in medical screening?", options: ["Recall", "Training Loss", "R² Score", "MSE"], answerIndex: 0 },
      { q: "K-Means clustering belongs to which ML family?", options: ["Supervised", "Unsupervised", "Reinforcement", "Semi-supervised"], answerIndex: 1 },
      { q: "Why do we split data into train, validation, and test sets?", options: ["Make code run faster", "Prevent unbiased evaluation leakage", "Double dataset size", "Avoid feature scaling"], answerIndex: 1 },
    ],
  },
  {
    id: "badge-digital",
    skillId: "digital-electronics",
    title: "Digital Logic Pro",
    branch: "ECE",
    level: "Core",
    accent: "cyan",
    description: "Demonstrate mastery over gates, flip-flops, timing, and Boolean logic.",
    passPercent: 75,
    questions: [
      { q: "Which logic gate is known as a universal gate?", options: ["AND", "XOR", "NAND", "OR"], answerIndex: 2 },
      { q: "How many flip-flops are needed for a Mod-8 ripple counter?", options: ["2", "3", "4", "8"], answerIndex: 1 },
      { q: "Setup time requires input data to stay stable:", options: ["Before the clock edge", "After reset only", "Only during power-up", "During idle power mode"], answerIndex: 0 },
      { q: "By De Morgan's Law, NOT(A OR B) equals:", options: ["(NOT A) OR (NOT B)", "(NOT A) AND (NOT B)", "A AND B", "A XOR B"], answerIndex: 1 },
    ],
  },
  {
    id: "badge-embedded",
    skillId: "embedded-c",
    title: "Embedded C & IoT",
    branch: "ECE",
    level: "Applied",
    accent: "success",
    description: "Show readiness in bare-metal C, interrupts, and microcontroller protocols.",
    passPercent: 75,
    questions: [
      { q: "Which keyword prevents stale caching for variables modified inside an ISR?", options: ["static", "volatile", "inline", "extern"], answerIndex: 1 },
      { q: "Which protocol uses two shared wires (SDA and SCL) with addressing?", options: ["UART", "I2C", "SPI", "Ethernet"], answerIndex: 1 },
      { q: "Which protocol is most popular for lightweight publish-subscribe IoT telemetry?", options: ["FTP", "SMTP", "MQTT", "SSH"], answerIndex: 2 },
      { q: "What drops an ESP32 node's power usage to microamps between sensor readings?", options: ["Busy-wait loop", "Higher clock speed", "Deep sleep mode", "Disabling ground"], answerIndex: 2 },
    ],
  },
  {
    id: "badge-vlsi",
    skillId: "verilog",
    title: "Verilog & RTL Basics",
    branch: "ECE",
    level: "Core",
    accent: "warning",
    description: "Confirm RTL design conventions for FPGA and ASIC workflows.",
    passPercent: 75,
    questions: [
      { q: "Which assignment operator should be used in clocked sequential always blocks?", options: ["=", "<=", "==", ":="], answerIndex: 1 },
      { q: "Which of these is typically NOT synthesizable hardware?", options: ["assign y = a & b;", "always @(posedge clk)", "#10 delay in testbench", "case statement with default"], answerIndex: 2 },
      { q: "What can an incomplete if/else in a combinational always block accidentally infer?", options: ["Multiplier", "Unintended latch", "PLL", "Cache"], answerIndex: 1 },
      { q: "Which step converts RTL code into a gate-level netlist?", options: ["Synthesis", "Simulation", "Packaging", "Tape-out"], answerIndex: 0 },
    ],
  },
  {
    id: "badge-cloud",
    skillId: "cloud-computing",
    title: "Cloud & DevOps Starter",
    branch: "IT",
    level: "Foundation",
    accent: "primary",
    description: "Verify fundamentals of containers, auto-scaling, and CI/CD pipelines.",
    passPercent: 75,
    questions: [
      { q: "Adding more server instances behind a load balancer is called:", options: ["Vertical scaling", "Horizontal scaling", "Overclocking", "Defragmentation"], answerIndex: 1 },
      { q: "What does Docker package together?", options: ["Only HTML files", "App code and its dependencies", "A physical motherboard", "DNS servers only"], answerIndex: 1 },
      { q: "In CI/CD, what does CI stand for?", options: ["Cloud Infrastructure", "Continuous Integration", "Container Isolation", "Code Indexing"], answerIndex: 1 },
      { q: "If a secret API key is pushed to GitHub, what is the FIRST action?", options: ["Revoke & rotate the key immediately", "Rename the variable", "Wait until next sprint", "Close the issue"], answerIndex: 0 },
    ],
  },
];

/* ──────────────────────────────────────────────────────────────
 * Feature 6: Ask a Mentor Board ("Learn from seniors and alumni")
 * ────────────────────────────────────────────────────────────── */
export interface MentorReply {
  id: string;
  author: string;
  role: string;
  batch: string;
  body: string;
  timestamp: string;
}

export interface MentorThread {
  id: string;
  title: string;
  question: string;
  topic: "IT" | "ECE" | "Placements" | "Projects" | "Resume";
  askedBy: string;
  upvotes: number;
  timestamp: string;
  replies: MentorReply[];
}

export const INITIAL_MENTOR_THREADS: readonly MentorThread[] = [
  {
    id: "m-1",
    title: "I'm from ECE — should I target VLSI core roles or AI/Software placements?",
    question: "I enjoy Digital Electronics and Python equally. How do I decide which track to focus on in 6th semester without regretting it?",
    topic: "ECE",
    askedBy: "Ananya R., 3rd Year ECE",
    upvotes: 24,
    timestamp: "2 hours ago",
    replies: [
      {
        id: "r-1",
        author: "Rohan Kulkarni",
        role: "RTL Design Engineer @ Qualcomm",
        batch: "Alumni '23",
        body: "Do one 3-week mini-project in both! Try the Career Simulation here first. If you love timing diagrams and hardware state machines, double down on Verilog/VLSI (great long-term stability & pay). If you love fast iteration and shipping products, Python + AI/Backend opens far more entry-level seats. Many ECE grads also thrive in Embedded AI — a great hybrid!",
        timestamp: "1 hour ago",
      },
    ],
  },
  {
    id: "m-2",
    title: "How many projects should be on a fresher resume for internships?",
    question: "Should I list 6 small tutorial clones or 2 original end-to-end projects?",
    topic: "Resume",
    askedBy: "K. Navya, 3rd Year IT",
    upvotes: 31,
    timestamp: "5 hours ago",
    replies: [
      {
        id: "r-2",
        author: "Priya Menon",
        role: "SDE-2 @ Microsoft",
        batch: "Alumni '22",
        body: "Always pick 2–3 strong, original projects over 6 clones! Make sure each project bullet states: (1) what problem you solved, (2) tech stack used, and (3) a measurable outcome — e.g. 'reduced query latency by 40%' or 'achieved 91% F1-score'. Always include a live GitHub link.",
        timestamp: "4 hours ago",
      },
    ],
  },
  {
    id: "m-3",
    title: "Best GitHub habits for absolute beginners working in a college team?",
    question: "Our team has 4 members and 0 GitHub knowledge. How do we collaborate without breaking each other's code?",
    topic: "Projects",
    askedBy: "K. Srikavya, Team Compass Crew",
    upvotes: 42,
    timestamp: "Yesterday",
    replies: [
      {
        id: "r-3",
        author: "Siddharth Rao",
        role: "Staff Platform Engineer",
        batch: "Alumni '21",
        body: "Keep it simple! (1) One person creates the repo and invites the other 3 as Collaborators. (2) Install GitHub Desktop if commands feel scary — it's visual click-and-commit! (3) Never push directly over someone else's work: make a branch per feature, open a Pull Request, and merge after review. (4) Keep a clean README.md with screenshots!",
        timestamp: "Yesterday",
      },
    ],
  },
  {
    id: "m-4",
    title: "How do I crack my first voice/technical mock interview without freezing?",
    question: "I know the concepts when reading, but I panic when answering out loud in interviews.",
    topic: "Placements",
    askedBy: "K. Parnitha, 3rd Year",
    upvotes: 19,
    timestamp: "2 days ago",
    replies: [
      {
        id: "r-4",
        author: "Divya Nair",
        role: "Data Scientist @ Amazon",
        batch: "Alumni '23",
        body: "Use the Voice Mock Interview feature every single day for 10 minutes! Use the 3-step speaking frame: (1) Define the concept in 1 sentence, (2) Give 1 concrete example, (3) Mention a trade-off or fix. Speaking aloud trains muscle memory faster than silently reading notes.",
        timestamp: "1 day ago",
      },
    ],
  },
  {
    id: "m-5",
    title: "Are NPTEL & skill badges actually noticed by recruiters?",
    question: "Do hiring managers care about online certificates and verified skill badges?",
    topic: "IT",
    askedBy: "J. Varshini, 3rd Year",
    upvotes: 15,
    timestamp: "3 days ago",
    replies: [
      {
        id: "r-5",
        author: "Vikram Reddy",
        role: "Embedded Lead @ Bosch",
        batch: "Alumni '22",
        body: "Badges won't replace a working project, but they act as strong proof signals — especially when paired with a GitHub repo. Use badges to validate fundamentals early, then point recruiters to your projects in interviews.",
        timestamp: "2 days ago",
      },
    ],
  },
];

export const MENTOR_SIMULATED_REPLIES: Record<MentorThread["topic"], string> = {
  IT: "Great question! For IT roles, focus on strong fundamentals (DSA + SQL + Git), pair one deployed full-stack or AI project with a clean GitHub README, and practice explaining architecture decisions aloud in the Voice Mock Interview.",
  ECE: "Solid ECE focus! Combine theory with practical simulation — test Verilog modules on EDA Playground/ModelSim or build a real ESP32/STM32 sensor demo. Document schematics and wave outputs on GitHub so recruiters can see your engineering rigor.",
  Placements: "To boost placement readiness: (1) keep your resume to 1 crisp page, (2) practice 2 voice mock interview answers daily, (3) check your Skill Gap Analyzer weekly, and (4) apply early to matched Internship Alerts before deadlines close.",
  Projects: "Make your project stand out by solving a real campus/local problem, keeping clean commits on GitHub, adding a live demo link, and documenting setup instructions clearly in README.md. Quality beats quantity every time!",
  Resume: "Keep resumes ATS-friendly: crisp action verbs, quantified results, matched technical keywords (run the Resume Upload tool to check!), and active links to GitHub & LinkedIn.",
};
