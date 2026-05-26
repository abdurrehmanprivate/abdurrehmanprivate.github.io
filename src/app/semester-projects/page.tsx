"use client";

import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import Link from "next/link";

interface AcademicProject {
  title: string;
  course: string;
  category: string;
  tagline: string;
  description: string;
  tags: string[];
  metrics: string;
  accentColor: string;
  icon: string;
}

const academicProjects: AcademicProject[] = [
  {
    title: "Secure Online Voting System",
    course: "CY-4001 Secure Software Design",
    category: "Secure Software Engineering",
    tagline: "A military-grade secure electronic voting platform with immutable audit trails.",
    description:
      "Engineered a secure Flask-based online voting system implementing end-to-end client-side encryption using hybrid RSA-4096 and AES-256-GCM. Designed an immutable, blockchain-inspired audit log chain secured with HMAC-SHA256, protecting against database-level tampering. Developed a rigorous 127-case automated test suite validating OWASP Top 10 mitigations, RBAC decorators, Argon2id password hashing, and TOTP 2FA.",
    tags: ["Python", "Flask", "SQLAlchemy", "PyCryptodome", "WTForms", "Flask-Talisman", "SQLite"],
    metrics: "100% pass on 127 automated security/endpoint tests, completed comprehensive STRIDE/PASTA threat models.",
    accentColor: "#5eead4",
    icon: "🗳️",
  },
  {
    title: "DE-PWNED: Decentralized Breach Registry",
    course: "Blockchain and Cryptocurrency",
    category: "Web3 & Blockchain Security",
    tagline: "A privacy-preserving, censorship-resistant Web3 alternative to Have I Been Pwned.",
    description:
      "Developed a decentralized, tamper-proof credential breach notification registry on the Ethereum blockchain to eliminate centralized single points of failure. Implemented custom Solidity smart contracts managing an immutable breach ledger without exposing individual credential data. Integrated MetaMask and Ganache to facilitate zero-trust, privacy-preserving credential breach verification for end-users.",
    tags: ["Solidity", "Ethereum", "Web3.py", "MetaMask", "Ganache", "JavaScript"],
    metrics: "Deployed and verified smart contracts on a local Ganache testnet, enabling secure, real-time breach lookups with zero exposure of raw credentials.",
    accentColor: "#a855f7",
    icon: "🔗",
  },
  {
    title: "AI-Augmented Malware Classification",
    course: "Vulnerability Assessment & Reverse Engineering",
    category: "Malware Analysis & Machine Learning",
    tagline: "Automating malware family classification using static/dynamic reverse engineering and machine learning.",
    description:
      "Built a pipeline that extracts static (opcode n-grams, PE headers, API imports) and dynamic (registry writes, processes, network connections) features from malware binaries using Ghidra and sandbox logs. Manually engineered feature vectors to train machine learning classifiers capable of identifying malware families. Integrated Sentence-BERT to embed sandbox description logs, clustering malicious behavior patterns automatically.",
    tags: ["Python", "Scikit-learn", "PyTorch", "Sentence-BERT", "Ghidra", "Cuckoo Sandbox"],
    metrics: "Evaluated classification performance on VirusShare malware logs, achieving high precision/recall across multiple families.",
    accentColor: "#14b8a6",
    icon: "🦠",
  },
  {
    title: "Edge Databases in IoT Security",
    course: "CY-3002 Database Systems",
    category: "Edge Security Architecture",
    tagline: "An applied hybrid-encrypted SQLite/MongoDB database prototype with real-time ML anomaly detection.",
    description:
      "Proposed and prototyped an optimized three-tier security architecture to protect IoT edge databases from interception, tampering, and denial-of-service attacks. Developed an SQLite/MongoDB local database layer utilizing hybrid AES/RSA lightweight encryption and Attribute-Based Access Control (ABAC). Integrated an ML-based anomaly detection engine at the database layer trained and evaluated on the UNSW-NB15 intrusion dataset.",
    tags: ["Python", "SQLite", "MongoDB", "Kali Linux", "PyCA/Cryptography", "Scikit-learn"],
    metrics: "Achieved a 60% reduction in query latency (25ms vs 65ms) and verified an 85% attack detection rate with a 7% false-positive rate under simulated high-load conditions.",
    accentColor: "#06b6d4",
    icon: "📦",
  },
  {
    title: "Forensic SSD TRIM Recovery Tool",
    course: "CY-3006 Digital Forensics",
    category: "Forensic Tool Development",
    tagline: "Programmatic extraction and data recovery from drives subject to TRIM active states.",
    description:
      "Developed a customized forensic recovery tool designed to extract and reconstruct deleted file structures from SSDs and HDDs that are actively subject to TRIM commands. Bypassed standard OS sector-wiping assumptions by analyzing low-level NTFS/FAT32 filesystems, recovering orphaned metadata and Master File Table (MFT) records. Implemented cryptographic integrity checking for all recovered evidence to ensure admissibility in legal proceedings.",
    tags: ["Python", "FTK Imager", "Autopsy", "Sleuthkit", "PyDisk", "Forensic Hashing"],
    metrics: "Successfully parsed raw disk images from NIST CFREDS databases, recovering orphaned file structures and maintaining a strict, verifiable cryptographic chain of custody.",
    accentColor: "#22c55e",
    icon: "🔍",
  },
  {
    title: "Smart City Waste Routing Optimization",
    course: "CS-2001 Data Structures",
    category: "Algorithmic Engineering",
    tagline: "Custom C++ graph-driven routing optimizer with real-time sensor-triggered path recalculation.",
    description:
      "Designed and built a high-performance routing optimization engine for simulated IoT-connected smart cities. Implemented custom Graph data structures, Priority Queues (using a custom Binary Min-Heap), and Dijkstra's shortest-path algorithm entirely from scratch in C++. Programmed a real-time event system allowing edge sensors to push capacity alerts, dynamically recalculating the optimal collection path on the fly.",
    tags: ["C++", "STL Vectors", "Raw File I/O", "Graph Algorithms", "Heap", "Custom Data Structures"],
    metrics: "Islamabad-based 56-vertex graph, managing 50 IoT bins, 5 dumping sites, and 5 depots with seamless dynamic recalculation.",
    accentColor: "#ec4899",
    icon: "♻️",
  },
  {
    title: "Cybernary Platform",
    course: "CS-3005 Web Engineering",
    category: "Secure Web Development",
    tagline: "A specialized, secure online education platform bridging academia and hands-on cybersecurity.",
    description:
      "Architected Cybernary, a modern cybersecurity learning management platform styled similarly to Udemy but containing active, hands-on labs. Implemented a secure backend that safeguards student data, logs course progression, and sandbox-runs basic cybersecurity tools. Focused on creating an affordable, high-quality channel to translate theoretical academic cybersecurity lessons into immediate, practical skill sets.",
    tags: ["JavaScript", "Node.js", "Express", "MongoDB", "TailwindCSS", "JWT Authentication"],
    metrics: "Successfully developed a functional prototype featuring secure user registration, course catalogs, interactive quizzes, and embedded practical security utilities.",
    accentColor: "#f59e0b",
    icon: "🎓",
  },
];

const defaultTiltOptions = {
  max: 12,
  scale: 1.01,
  speed: 400,
  glare: true,
  "max-glare": 0.12,
};

export default function SemesterProjects() {
  return (
    <main className="relative z-0 min-h-screen bg-hero-bg overflow-x-hidden">
      {/* Ambient Background Effects */}
      <div className="star-field" />
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />

      {/* Header Bar */}
      <nav className="glassmorphism w-full z-50 border-b border-accent/5 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 sm:px-16 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold transition-all duration-300 group-hover:scale-110"
              style={{
                background: "linear-gradient(135deg, rgba(145, 94, 255, 0.3), rgba(94, 234, 212, 0.3))",
                border: "1px solid rgba(94, 234, 212, 0.2)",
                color: "#5eead4",
              }}
            >
              AR
            </div>
            <span className="text-white font-semibold text-lg hidden sm:block">
              Abdur Rehman
            </span>
          </Link>
          <Link
            href="/"
            className="text-secondary hover:text-accent transition-colors duration-300 text-sm font-semibold tracking-wide uppercase flex items-center gap-2"
          >
            ← Back to Home
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="sm:px-16 px-6 pt-16 pb-8 max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="sm:text-[18px] text-[14px] text-accent uppercase tracking-wider font-semibold">
            Academic Coursework & Laboratory Prototypes
          </p>
          <h1 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mt-3">
            Semester Projects<span className="text-accent">.</span>
          </h1>
          <p className="mt-4 text-secondary text-[16px] max-w-3xl mx-auto leading-[30px]">
            A comprehensive repository of cybersecurity systems, cryptographic protocols, Web3 architectures, and forensic utilities engineered throughout my coursework at FAST-NUCES Islamabad.
          </p>
        </motion.div>
      </section>

      {/* Grid Container */}
      <section className="sm:px-16 px-6 pb-20 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-wrap justify-center gap-8 mt-12">
          {academicProjects.map((project, index) => (
            <div key={project.title} className="xs:w-[380px] sm:w-[360px] md:w-[380px] w-full shrink-0">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.15 }}
                className="w-full h-full"
              >
                <Tilt options={defaultTiltOptions}>
                  <div
                    className="relative rounded-2xl p-[1px] overflow-hidden h-full group"
                    style={{
                      background: `linear-gradient(135deg, ${project.accentColor}20, transparent 50%, ${project.accentColor}10)`,
                    }}
                  >
                    {/* Hover border glow */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${project.accentColor}40, transparent 40%, transparent 60%, ${project.accentColor}30)`,
                      }}
                    />

                    {/* Content Area */}
                    <div className="relative bg-tertiary rounded-2xl p-6 min-h-[460px] flex flex-col justify-between h-full">
                      <div>
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">{project.icon}</span>
                            <span
                              className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase"
                              style={{
                                background: `${project.accentColor}15`,
                                color: project.accentColor,
                                border: `1px solid ${project.accentColor}30`,
                              }}
                            >
                              {project.category}
                            </span>
                          </div>
                          <span className="text-[11px] text-secondary opacity-60 font-medium">
                            {project.course.split(" ")[0]}
                          </span>
                        </div>

                        {/* Title and Course */}
                        <h3 className="text-white text-[22px] font-bold mt-2">
                          {project.title}
                        </h3>
                        <p className="text-[12px] text-secondary font-medium tracking-wide mt-1" style={{ color: `${project.accentColor}cc` }}>
                          {project.course}
                        </p>

                        {/* Tagline */}
                        <p className="text-[13px] text-white-100 font-semibold italic mt-3 leading-relaxed">
                          &ldquo;{project.tagline}&rdquo;
                        </p>

                        {/* Description */}
                        <p className="text-secondary text-[13px] leading-[22px] mt-3">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-6">
                        {/* Metrics Block */}
                        {project.metrics && (
                          <div className="mb-4 p-3 rounded-lg bg-black-100/50 border border-white/5">
                            <p className="text-[10px] uppercase text-accent font-semibold tracking-wider mb-1">
                              Metrics & Outcomes
                            </p>
                            <p className="text-[12px] text-secondary leading-relaxed">
                              {project.metrics}
                            </p>
                          </div>
                        )}

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-md text-[10px] font-medium tracking-wide transition-transform hover:scale-105"
                              style={{
                                background: `${project.accentColor}10`,
                                color: project.accentColor,
                                border: `1px solid ${project.accentColor}15`,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 border-t border-white/5 relative z-10">
        <p className="text-secondary text-sm opacity-60">
          &copy; 2026 Abdur Rehman. Verified FAST-NUCES Cyber Security Portfolio.
        </p>
      </footer>
    </main>
  );
}
