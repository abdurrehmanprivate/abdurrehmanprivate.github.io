/* ─────────────────────────────────────────────────────────────
   Single source of truth for all portfolio content.
   Edit facts here; components only handle presentation.
   ───────────────────────────────────────────────────────────── */

export const profile = {
  name: "Abdur Rehman",
  role: "SOC Analyst & Security Engineer",
  current: { title: "SOC Analyst Intern", org: "LMKR" },
  location: "Islamabad, Pakistan",
  email: "abdurrehmanprivate@gmail.com",
  github: "https://github.com/abdurrehmanprivate",
  githubUser: "abdurrehmanprivate",
  linkedin: "https://www.linkedin.com/in/abdur-rehman-profile",
  site: "https://abdur-rehman.me",
  summary:
    "BS Cybersecurity graduate from FAST-NUCES (June 2026). I work across the blue-team stack: SIEM engineering, detection pipelines, SOAR automation and digital forensics, with red-team experience that tells me what attackers actually do.",
};

export const focusAreas = [
  "SOC Operations",
  "Detection Engineering",
  "Security Automation",
  "Digital Forensics",
];

export const stats = [
  { value: "4", label: "Security & teaching roles" },
  { value: "300+", label: "Students mentored as TA" },
  { value: "7", label: "Certifications earned" },
  { value: "<5 min", label: "MTTD on SOCentriq pipeline" },
];

export interface Experience {
  title: string;
  company: string;
  date: string;
  current?: boolean;
  points: string[];
  tags: string[];
}

export const experiences: Experience[] = [
  {
    title: "SOC Analyst Intern",
    company: "LMKR (Halliburton-affiliated)",
    date: "Jul 2026 - Present",
    current: true,
    points: [
      "Monitoring and triaging security alerts as part of the SOC team at LMKR, a Halliburton-affiliated technology company.",
      "Applying SIEM-based analysis, incident documentation, and escalation workflows in a live enterprise security operations environment.",
      "Building on prior SOC and red teaming experience to support detection and response operations.",
    ],
    tags: ["SIEM", "Alert Triage", "Incident Response"],
  },
  {
    title: "Cybersecurity Intern (SecOps Domain)",
    company: "SNSKIES",
    date: "Jul 2025 - Sep 2025",
    points: [
      "Monitored enterprise network operations and performed real-time analysis of security events across hybrid-cloud environments using SIEM tooling, contributing directly to L1 SOC workflows.",
      "Contributed to SOCentriq development, integrating distributed network components and optimizing Logstash data ingestion pipelines to support real-time threat detection and alert correlation.",
      "Gained hands-on SOC experience in alert triage, log monitoring, and incident documentation across Linux and Windows environments, aligning with SOC operational standards.",
      "Supported vulnerability scanning activities and tracked remediation statuses across monitored enterprise infrastructure.",
    ],
    tags: ["Wazuh", "Logstash", "Hybrid Cloud", "L1 SOC"],
  },
  {
    title: "Red Teaming Intern",
    company: "ITSOLERA",
    date: "Jun 2025 - Aug 2025",
    points: [
      "Performed penetration testing across multiple client network environments, identifying critical vulnerabilities in firewall rules, network configurations, and access controls, providing firsthand knowledge of attacker techniques relevant to SOC detection.",
      "Developed Python-based tools for automated vulnerability assessment and network reconnaissance, improving speed and accuracy of threat identification.",
      "Documented findings and collaborated with security teams on network-level mitigation strategies, developing skills in structured incident reporting and remediation tracking.",
    ],
    tags: ["Penetration Testing", "Python", "Recon"],
  },
  {
    title: "Lab Demonstrator / Teaching Assistant",
    company: "FAST-NUCES",
    date: "Aug 2024 - Jun 2026",
    points: [
      "Delivered technical lab sessions for Computer Networks, Network Security, Digital Forensics, Ethical Hacking, and Data Structures courses, mentoring 300+ students on network infrastructure and security protocols.",
      "Demonstrated real-world security scenarios including firewall rules, ACL implementation, and traffic analysis using live virtualization environments.",
      "Managed lab infrastructure uptime, diagnosing and resolving connectivity, performance, and configuration issues across Windows and Linux systems.",
    ],
    tags: ["Networking", "Teaching", "Lab Ops"],
  },
];

export interface Project {
  title: string;
  kicker: string;
  description: string;
  highlights?: string[];
  pipeline?: string[];
  tags: string[];
  githubUrl?: string;
  featured?: boolean;
  note?: string;
}

export const projects: Project[] = [
  {
    title: "SOCentriq",
    kicker: "Agentic AI SOC · Final Year Project",
    description:
      "An end-to-end agentic AI Security Operations Center for autonomous threat detection, telemetry enrichment, threat-graph correlation and human-in-the-loop reinforcement learning. Built as my Final Year Project in partnership with SnSkies.",
    highlights: [
      "8-layer Logstash pipeline expands raw events from ~15 to 160+ enriched fields (GeoIP, STIX 2.1 IOCs)",
      "Dynamic login anomaly scoring with privileged-account multipliers and AI incident summaries",
      "Phishing campaign correlation across hosts using a Neo4j knowledge graph and Milvus vector search",
      "Analyst feedback trains an offline RL policy that tunes live alert thresholds",
    ],
    pipeline: ["Wazuh + Zeek", "Logstash CTI", "AI Agents", "Analyst UI"],
    tags: ["Wazuh", "Zeek", "Logstash", "MISP", "Neo4j", "Milvus", "LLaMA 3.1", "React"],
    githubUrl: "https://github.com/abdurrehmanprivate/SOCentriq",
    featured: true,
    note: "Supervisor verification completed",
  },
  {
    title: "Automation Bliss",
    kicker: "SOAR Platform",
    description:
      "A custom SOAR platform integrating Shuffle with TheHive to automate incident response. Python playbooks handle alert enrichment, MISP threat-intel lookups and automated containment, cutting MTTR for routine SOC tasks.",
    tags: ["Shuffle", "TheHive", "MISP", "Python"],
  },
  {
    title: "De-Pwned",
    kicker: "Web3 Breach Registry",
    description:
      "A privacy-preserving, decentralized alternative to Have I Been Pwned. Emails are SHA-256 hashed in the browser and only the hash ever touches the Ethereum smart contract.",
    tags: ["Solidity", "Hardhat", "Ethers.js v6", "React", "Web3.py"],
    githubUrl: "https://github.com/abdurrehmanprivate/de-pwned-registry",
  },
  {
    title: "SIEM Stack Deployment",
    kicker: "Monitoring & Compliance",
    description:
      "A full Wazuh SIEM deployment with Logstash for centralized log monitoring across hybrid infrastructure, custom detection rules and dashboards, plus a PostgreSQL evidence-tracking system behind strict firewall and ACL controls.",
    tags: ["Wazuh", "Logstash", "PostgreSQL", "Detection Rules"],
  },
];

export const arsenal: { group: string; items: string[] }[] = [
  {
    group: "Detection & Response",
    items: ["Wazuh SIEM", "OpenSearch", "Logstash", "Filebeat", "Zeek", "TheHive", "Shuffle SOAR"],
  },
  {
    group: "Threat Intelligence",
    items: ["MISP", "STIX 2.1", "AbuseIPDB", "MITRE ATT&CK", "Neo4j", "Milvus"],
  },
  {
    group: "Forensics & Reverse Engineering",
    items: ["Autopsy", "FTK Imager", "Sleuth Kit", "Belkasoft", "Ghidra", "WinDbg", "x86-64 ASM"],
  },
  {
    group: "Offensive Security",
    items: ["Kali Linux", "Penetration Testing", "Network Recon", "OWASP Top 10", "API Security"],
  },
  {
    group: "Engineering & Cloud",
    items: ["Python", "C++", "Solidity", "React", "Node.js", "PostgreSQL", "AWS", "Docker", "CI/CD"],
  },
];

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  details: string;
  verificationUrl?: string;
  badge?: string;
}

export const certifications: Certification[] = [
  {
    title: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    date: "2025",
    details: "Security principles, BC/DR, incident response, access control, network security and security operations.",
  },
  {
    title: "AWS Academy Graduate: Microservices and CI/CD",
    issuer: "AWS Academy",
    date: "Dec 2025",
    details: "Architecture patterns, containerized and serverless deployments, and CI/CD pipelines on AWS.",
    verificationUrl: "https://www.credly.com/go/inQbHoI9",
  },
  {
    title: "API Security Fundamentals '25",
    issuer: "APIsec University",
    date: "Jan 2026",
    details: "Securing REST and GraphQL APIs, OWASP API Top 10 and automated API testing in DevSecOps.",
    verificationUrl: "https://www.credly.com/badges/e8878873-3e8a-4ce2-8c4e-90e7bcda274e",
  },
  {
    title: "Windows Forensics with Belkasoft",
    issuer: "Belkasoft",
    date: "Feb 2025",
    details: "Acquisition, registry, event logs and file-system artifacts on Windows devices.",
    badge: "100% final exam",
  },
  {
    title: "BelkaGPT: Effective AI in DFIR",
    issuer: "Belkasoft",
    date: "2025",
    details: "Applying LLMs and natural-language queries to forensic and incident-response investigations.",
  },
  {
    title: "Architecture 1001 (x86-64) & Debuggers 1011 (WinDbg)",
    issuer: "OpenSecurityTraining2",
    date: "2025",
    details: "Low-level CPU architecture, assembly, stack and heap analysis, and debugging with WinDbg.",
  },
  {
    title: "Ethical Hacking Essentials (EHE)",
    issuer: "EC-Council",
    date: "2025",
    details: "Footprinting, scanning, system hacking, web application attacks and wireless security.",
  },
];

export const honors = [
  {
    title: "Dean's Honor List",
    org: "FAST-NUCES Islamabad",
    date: "Spring 2025 · Spring 2026",
    metric: "CGPA 3.19 / 4.00",
    details:
      "Placed on the Dean's Honor List in two semesters for outstanding GPA performance in the Department of Cyber Security.",
  },
  {
    title: "Teaching Assistant & Lab Demonstrator",
    org: "FAST-NUCES Islamabad",
    date: "Aug 2024 - Jun 2026",
    metric: "300+ students mentored",
    details:
      "Selected to lead labs for Computer Networks, Network Security, Digital Forensics, Ethical Hacking and Data Structures.",
  },
];

export interface AcademicProject {
  title: string;
  course: string;
  category: string;
  tagline: string;
  description: string;
  tags: string[];
  metrics: string;
}

export const academicProjects: AcademicProject[] = [
  {
    title: "Secure Online Voting System",
    course: "CY-4001 Secure Software Design",
    category: "Secure Software Engineering",
    tagline: "End-to-end encrypted e-voting with a tamper-evident audit chain.",
    description:
      "Flask-based voting system with client-side hybrid RSA-4096 and AES-256-GCM encryption, a blockchain-inspired audit log chained with HMAC-SHA256, Argon2id password hashing, TOTP 2FA and RBAC decorators, threat-modeled with STRIDE and PASTA.",
    tags: ["Python", "Flask", "SQLAlchemy", "PyCryptodome", "Flask-Talisman", "SQLite"],
    metrics: "100% pass on 127 automated security and endpoint tests covering the OWASP Top 10.",
  },
  {
    title: "DE-PWNED: Decentralized Breach Registry",
    course: "Blockchain and Cryptocurrency",
    category: "Web3 & Blockchain Security",
    tagline: "A censorship-resistant, privacy-preserving Have I Been Pwned.",
    description:
      "Solidity smart contracts manage an immutable breach ledger that never stores raw credentials. MetaMask integration lets researchers submit hashed breach batches and users verify exposure with zero-trust lookups.",
    tags: ["Solidity", "Ethereum", "Web3.py", "MetaMask", "Ganache", "JavaScript"],
    metrics: "Contracts deployed and verified on a local testnet with real-time lookups and zero raw-credential exposure.",
  },
  {
    title: "AI-Augmented Malware Classification",
    course: "Vulnerability Assessment & Reverse Engineering",
    category: "Malware Analysis & ML",
    tagline: "Classifying malware families from static and dynamic features.",
    description:
      "Pipeline extracting opcode n-grams, PE headers and API imports with Ghidra alongside sandbox behaviour (registry writes, processes, network). Engineered feature vectors train family classifiers, and Sentence-BERT embeddings cluster sandbox reports.",
    tags: ["Python", "Scikit-learn", "PyTorch", "Sentence-BERT", "Ghidra", "Cuckoo Sandbox"],
    metrics: "Evaluated on VirusShare samples with high precision and recall across multiple families.",
  },
  {
    title: "Edge Databases in IoT Security",
    course: "CY-3002 Database Systems",
    category: "Edge Security Architecture",
    tagline: "Encrypted edge storage with in-database anomaly detection.",
    description:
      "Three-tier architecture protecting IoT edge databases from interception, tampering and DoS. SQLite/MongoDB layer with hybrid AES/RSA encryption and ABAC, plus an ML anomaly engine trained on UNSW-NB15.",
    tags: ["Python", "SQLite", "MongoDB", "Kali Linux", "Cryptography", "Scikit-learn"],
    metrics: "60% lower query latency (25 ms vs 65 ms), 85% detection rate at 7% false positives under load.",
  },
  {
    title: "Forensic SSD TRIM Recovery Tool",
    course: "CY-3006 Digital Forensics",
    category: "Forensic Tool Development",
    tagline: "Recovering evidence from drives under active TRIM.",
    description:
      "Custom tool reconstructing deleted file structures on SSDs and HDDs subject to TRIM by parsing NTFS/FAT32 at a low level, recovering orphaned metadata and MFT records with cryptographic integrity checks on all evidence.",
    tags: ["Python", "FTK Imager", "Autopsy", "Sleuth Kit", "Forensic Hashing"],
    metrics: "Parsed NIST CFREDS images, recovering orphaned structures with a verifiable chain of custody.",
  },
  {
    title: "Smart City Waste Routing Optimization",
    course: "CS-2001 Data Structures",
    category: "Algorithmic Engineering",
    tagline: "Sensor-driven route recalculation built from scratch in C++.",
    description:
      "Custom graph, binary min-heap priority queue and Dijkstra implementation in C++. Edge sensors push capacity alerts that trigger real-time recalculation of the optimal collection route.",
    tags: ["C++", "Graph Algorithms", "Heaps", "File I/O"],
    metrics: "56-vertex Islamabad graph with 50 IoT bins, 5 dumping sites and 5 depots, recalculated live.",
  },
  {
    title: "Cybernary Platform",
    course: "CS-3005 Web Engineering",
    category: "Secure Web Development",
    tagline: "A cybersecurity LMS with hands-on labs.",
    description:
      "Learning platform in the spirit of Udemy, with a secure backend that protects student data, tracks progression and runs basic security tools in a sandbox, turning theory into practical skills.",
    tags: ["JavaScript", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT"],
    metrics: "Working prototype with secure registration, course catalog, quizzes and embedded security utilities.",
  },
];

export const navLinks = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "arsenal", label: "Arsenal" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];
