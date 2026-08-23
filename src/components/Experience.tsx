"use client";

import { motion } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

/* ═══════════════════════════════════════════════════════════
   EXPERIENCE DATA — IMMUTABLE FACTS ONLY
   ═══════════════════════════════════════════════════════════ */

interface ExperienceData {
  title: string;
  company: string;
  date: string;
  iconBg: string;
  iconLetter: string;
  points: string[];
}

const experiences: ExperienceData[] = [
  {
    title: "SOC Analyst Intern",
    company: "LMKR (Halliburton-affiliated)",
    date: "Jul 2026 - Present",
    iconBg: "#3b82f6",
    iconLetter: "L",
    points: [
      "Monitoring and triaging security alerts as part of the SOC team at LMKR, a Halliburton-affiliated technology company.",
      "Applying SIEM-based analysis, incident documentation, and escalation workflows in a live enterprise security operations environment.",
      "Building on prior SOC and red teaming experience to support detection and response operations.",
    ],
  },
  {
    title: "Cybersecurity Intern (SecOps Domain)",
    company: "SNSKIES",
    date: "Jul 2025 - Sep 2025",
    iconBg: "#14b8a6",
    iconLetter: "S",
    points: [
      "Monitored enterprise network operations and performed real-time analysis of security events across hybrid-cloud environments using SIEM tooling, contributing directly to L1 SOC workflows.",
      "Contributed to SOCentriq development, integrating distributed network components and optimizing Logstash data ingestion pipelines to support real-time threat detection and alert correlation.",
      "Gained hands-on SOC experience in alert triage, log monitoring, and incident documentation across Linux and Windows environments, aligning with SOC operational standards.",
      "Supported vulnerability scanning activities and tracked remediation statuses across monitored enterprise infrastructure.",
    ],
  },
  {
    title: "Red Teaming Intern",
    company: "ITSOLERA",
    date: "Jun 2025 - Aug 2025",
    iconBg: "#915EFF",
    iconLetter: "I",
    points: [
      "Performed penetration testing across multiple client network environments, identifying critical vulnerabilities in firewall rules, network configurations, and access controls, providing firsthand knowledge of attacker techniques relevant to SOC detection.",
      "Developed Python-based tools for automated vulnerability assessment and network reconnaissance, improving speed and accuracy of threat identification.",
      "Documented findings and collaborated with security teams on network-level mitigation strategies, developing skills in structured incident reporting and remediation tracking.",
    ],
  },
  {
    title: "Lab Demonstrator / Teaching Assistant",
    company: "FAST-NUCES",
    date: "Aug 2024 - Jun 2026",
    iconBg: "#0ea5e9",
    iconLetter: "F",
    points: [
      "Delivered technical lab sessions for Computer Networks, Network Security, Digital Forensics, Ethical Hacking, and Data Structures courses, mentoring 300+ students on network infrastructure and security protocols.",
      "Demonstrated real-world security scenarios including firewall rules, ACL implementation, and traffic analysis using live virtualization environments.",
      "Managed lab infrastructure uptime, diagnosing and resolving connectivity, performance, and configuration issues across Windows and Linux systems.",
    ],
  },
];

/* ═══════════════════════════════════════════════════════════
   EXPERIENCE CARD
   ═══════════════════════════════════════════════════════════ */

function ExperienceCard({ experience }: { experience: ExperienceData }) {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "#1d1836",
        color: "#fff",
        border: "1px solid rgba(94, 234, 212, 0.08)",
        borderRadius: "12px",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
      }}
      contentArrowStyle={{ borderRight: "7px solid #232631" }}
      date={experience.date}
      iconStyle={{
        background: experience.iconBg,
        boxShadow: `0 0 0 4px rgba(94, 234, 212, 0.15), 0 0 20px rgba(94, 234, 212, 0.2)`,
      }}
      icon={
        <div className="flex justify-center items-center w-full h-full">
          <span className="text-white font-bold text-lg">
            {experience.iconLetter}
          </span>
        </div>
      }
    >
      <div>
        <h3 className="text-white text-[22px] font-bold leading-tight">
          {experience.title}
        </h3>
        <p className="text-accent text-[16px] font-semibold" style={{ margin: 0 }}>
          {experience.company}
        </p>
      </div>

      <ul className="mt-5 list-disc ml-5 space-y-3">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-white-100 text-[14px] pl-1 tracking-wider leading-relaxed opacity-90"
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
}

/* ═══════════════════════════════════════════════════════════
   EXPERIENCE SECTION
   ═══════════════════════════════════════════════════════════ */

export default function Experience() {
  return (
    <section id="experience" className="custom-section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
            What I have done so far
          </p>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mt-2">
            Work{" "}
            <span className="teal-gradient">Experience.</span>
          </h2>
        </motion.div>

        <div className="mt-20 flex flex-col">
          <VerticalTimeline lineColor="transparent" animate={false}>
            {experiences.map((experience, index) => (
              <ExperienceCard key={`experience-${index}`} experience={experience} />
            ))}
          </VerticalTimeline>
        </div>
      </div>
    </section>
  );
}