"use client";

import { motion } from "framer-motion";
import { Tilt } from "react-tilt";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  details: string;
  tags: string[];
  accentColor: string;
  icon: string;
}

const certifications: Certification[] = [
  {
    title: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    date: "2025",
    details: "Foundational cybersecurity credential covering security principles, business continuity, disaster recovery, incident response, access controls, network security, and security operations.",
    tags: ["Security Ops", "Access Control", "Network Security", "Incident Response"],
    accentColor: "#5eead4",
    icon: "🛡️",
  },
  {
    title: "AWS Academy Graduate - Microservices and CI/CD",
    issuer: "AWS Academy",
    date: "Dec 2025",
    verificationUrl: "https://www.credly.com/go/inQbHoI9",
    details: "12-hour advanced builder pathway validating architecture patterns, containerized deployments, serverless operations, and enterprise-grade CI/CD pipelines on AWS infrastructure.",
    tags: ["AWS Cloud", "Microservices", "CI/CD Pipelines", "Docker"],
    accentColor: "#a855f7",
    icon: "☁️",
  },
  {
    title: "Windows Forensics with Belkasoft",
    issuer: "Belkasoft",
    date: "Feb 2025",
    details: "Completed training course scoring a perfect 100% on final exam. Covers forensic acquisition, registry analysis, event logs, file system artifacts, and evidence extraction from Windows devices.",
    tags: ["Digital Forensics", "Incident Response", "Windows Artifacts", "Score: 100%"],
    accentColor: "#3b82f6",
    icon: "🔍",
  },
  {
    title: "API Security Fundamentals '25",
    issuer: "APIsec University",
    date: "Jan 2026",
    verificationUrl: "https://www.credly.com/badges/e8878873-3e8a-4ce2-8c4e-90e7bcda274e",
    details: "Validated knowledge in securing REST and GraphQL APIs, assessing OWASP API Top 10 vulnerabilities, and conducting automated API security testing in DevSecOps environments.",
    tags: ["API Security", "OWASP API 10", "DevSecOps", "Vulnerability Testing"],
    accentColor: "#14b8a6",
    icon: "🔑",
  },
  {
    title: "x86-64 Assembly (Architecture 1001) & WinDbg (Debuggers 1011)",
    issuer: "OpenSecurityTraining2",
    date: "2025",
    details: "Completed rigorous coursework in low-level CPU architectures, assembly programming, stack/heap analysis, software debugging, and reverse engineering using WinDbg.",
    tags: ["x86-64 Assembly", "WinDbg", "Reverse Engineering", "Low-Level Analysis"],
    accentColor: "#ec4899",
    icon: "💻",
  },
  {
    title: "BelkaGPT: Effective AI in DFIR",
    issuer: "Belkasoft",
    date: "2025",
    details: "Advanced training on integrating generative AI, large language models, and natural language query systems into digital forensics and incident response investigative workflows.",
    tags: ["GenAI", "DFIR", "AI Security", "Automation"],
    accentColor: "#06b6d4",
    icon: "🤖",
  },
  {
    title: "Ethical Hacking Essentials (EHE)",
    issuer: "EC-Council",
    date: "2025",
    details: "Foundational ethical hacking certification spanning footprinting, network scanning, system hacking, web application attacks, and wireless security concepts.",
    tags: ["Ethical Hacking", "Footprinting", "Network Scanning", "Web Attacks"],
    accentColor: "#f59e0b",
    icon: "🔓",
  },
];

const achievements = [
  {
    title: "Dean's Honor List",
    organization: "FAST-NUCES Islamabad",
    date: "Spring 2025",
    details: "Earned academic distinction and placement on the Dean's Honor List at FAST-NUCES Islamabad for outstanding academic and GPA performance in the Department of Cyber Security.",
    metric: "CGPA: 3.13 / 4.00",
    accentColor: "#22c55e",
    icon: "🏅",
  },
  {
    title: "Teaching Assistant & Lab Demonstrator",
    organization: "FAST-NUCES Islamabad",
    date: "Aug 2024 - Present",
    details: "Selected to lead technical lab sessions for Ethical Hacking, Network Security, and Computer Networks courses, mentoring 100+ cybersecurity students on enterprise infrastructure.",
    metric: "100+ Students Mentored",
    accentColor: "#5eead4",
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

export default function Certifications() {
  return (
    <>
      <section
        id="certifications"
        className="custom-section-padding max-w-7xl mx-auto relative z-0"
      >
      {/* Certifications Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.8 }}
        className="px-2"
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
          Professional Credentials
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mt-2">
          Certifications<span className="text-accent">.</span>
        </h2>
        <p className="mt-4 text-secondary text-[15px] max-w-3xl leading-[30px]">
          Industry-recognized professional certifications, cloud architecture credentials, and specialized digital forensics training.
        </p>
      </motion.div>

      {/* Certifications Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 justify-items-center w-full grid-equal-heights">
        {certifications.map((cert, index) => (
          <div
            key={cert.title}
            className="w-full max-w-[360px] h-full flex"
          >
            <motion.div
              className="w-full h-full flex"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.15 }}
            >
              <Tilt options={defaultTiltOptions} className="w-full h-full flex">
                <div
                  className="relative rounded-2xl p-[1px] overflow-hidden w-full h-full group flex"
                  style={{
                    background: `linear-gradient(135deg, ${cert.accentColor}20, transparent 50%, ${cert.accentColor}10)`,
                  }}
                >
                  {/* Hover border glow */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${cert.accentColor}40, transparent 40%, transparent 60%, ${cert.accentColor}30)`,
                    }}
                  />

                  {/* Content Area - Static Classes to Bypass JIT limits */}
                  <div className="custom-card-container cert-project-card w-full h-full">
                    <div>
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{cert.icon}</span>
                          <span
                            className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase"
                            style={{
                              background: `${cert.accentColor}15`,
                              color: cert.accentColor,
                              border: `1px solid ${cert.accentColor}30`,
                            }}
                          >
                            {cert.issuer}
                          </span>
                        </div>
                        <span className="text-[11px] text-secondary opacity-60 font-medium">
                          {cert.date}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="custom-card-title">
                        {cert.title}
                      </h3>

                      {/* Details */}
                      <p className="custom-card-description">
                        {cert.details}
                      </p>
                    </div>

                    <div>
                      {/* Tags - Static custom container */}
                      <div className="custom-tags-container">
                        {cert.tags.map((tag) => (
                          <span
                            key={tag}
                            className="custom-tag-badge"
                            style={{
                              background: `${cert.accentColor}10`,
                              color: cert.accentColor,
                              border: `1px solid ${cert.accentColor}15`,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Verification Link */}
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 text-[12px] font-semibold tracking-wider uppercase text-accent hover:underline flex items-center gap-1.5 transition-colors duration-300"
                        >
                          <span>Verify Credential</span>
                          <span>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          </div>
        ))}
      </div>
    </section>

      {/* Standalone Achievements & Honors Section with separate viewport context */}
      <section
        id="achievements"
        className="custom-section-padding max-w-7xl mx-auto relative z-0 mt-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.8 }}
          className="px-2"
        >
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
            Academic &amp; Leadership Distinctions
          </p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mt-2">
            Achievements &amp; Honors<span className="text-accent">.</span>
          </h2>
          <p className="mt-4 text-secondary text-[15px] max-w-3xl leading-[30px]">
            Recognitions of excellence and leadership within academic and cybersecurity programs.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center max-w-4xl mx-auto w-full grid-equal-heights">
          {achievements.map((ach, index) => (
            <div key={ach.title} className="w-full max-w-[480px] h-full flex">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="w-full h-full flex"
              >
                <Tilt options={defaultTiltOptions} className="w-full h-full flex">
                  <div
                    className="relative rounded-2xl p-[1px] overflow-hidden w-full h-full group flex"
                    style={{
                      background: `linear-gradient(135deg, ${ach.accentColor}20, transparent 50%, ${ach.accentColor}10)`,
                    }}
                  >
                    {/* Hover border glow */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${ach.accentColor}30, transparent 40%, transparent 60%, ${ach.accentColor}20)`,
                      }}
                    />

                    {/* Content Box - Static Classes to Bypass JIT limits */}
                    <div className="custom-card-container w-full h-full">
                      <div>
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-4xl">{ach.icon}</span>
                            <span
                              className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase"
                              style={{
                                background: `${ach.accentColor}15`,
                                color: ach.accentColor,
                                border: `1px solid ${ach.accentColor}30`,
                              }}
                            >
                              {ach.organization}
                            </span>
                          </div>
                          <span className="text-xs text-secondary font-semibold opacity-70">
                            {ach.date}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="custom-card-title">
                          {ach.title}
                        </h3>

                        {/* Details */}
                        <p className="custom-card-description">
                          {ach.details}
                        </p>
                      </div>

                      {/* Metric Block */}
                      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                        <span className="text-[11px] uppercase font-bold tracking-wider text-secondary opacity-60">
                          Outcome / Metric
                        </span>
                        <span
                          className="px-3 py-1 rounded-md text-xs font-bold"
                          style={{
                            background: `${ach.accentColor}15`,
                            color: ach.accentColor,
                            border: `1px solid ${ach.accentColor}25`,
                          }}
                        >
                          {ach.metric}
                        </span>
                      </div>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
