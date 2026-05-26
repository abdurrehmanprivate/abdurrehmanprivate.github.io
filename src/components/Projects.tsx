"use client";

import { motion } from "framer-motion";
import { Tilt } from "react-tilt";
import Link from "next/link";

/* ═══════════════════════════════════════════════════════════
   PROJECT DATA — IMMUTABLE FACTS ONLY
   ═══════════════════════════════════════════════════════════ */

interface ProjectData {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accentColor: string;
  icon: string;
}

const projects: ProjectData[] = [
  {
    title: "SOCentriq",
    subtitle: "Agentic AI SOC",
    description:
      "Architected a distributed hybrid-cloud SOC running Wazuh SIEM, MISP, Zeek, and LLaMA 3.1. Developed an 8-layer Logstash pipeline that ingests real-time network telemetry, expanding raw event fields from ~15 to 160+ enriched attributes including GeoIP and STIX 2.1 IOCs, achieving a sub-5-minute MTTD.",
    tags: ["LLaMA 3.1", "Wazuh SIEM", "Logstash", "MISP", "Zeek", "STIX 2.1"],
    accentColor: "#5eead4",
    icon: "🛡️",
  },
  {
    title: "Automation Bliss",
    subtitle: "SOAR Platform",
    description:
      "Developed a custom SOAR platform integrating Shuffle with TheHive to automate incident response workflows. Configured Python automation scripts for alert enrichment, MISP threat intelligence lookups, and automated threat containment, significantly reducing MTTR for SOC tasks.",
    tags: ["Shuffle SOAR", "TheHive", "MISP", "Python", "Incident Response"],
    accentColor: "#915EFF",
    icon: "⚡",
  },
  {
    title: "SIEM Stack Deployment",
    subtitle: "Security Monitoring & Compliance",
    description:
      "Deployed a full-scale Wazuh SIEM solution with Logstash integration for centralized log monitoring across hybrid infrastructure. Configured custom detection rules and dashboards, alongside a PostgreSQL-backed evidence tracking system with strict firewall and ACL controls.",
    tags: ["Wazuh SIEM", "Logstash", "PostgreSQL", "Custom Rules", "Compliance"],
    accentColor: "#14b8a6",
    icon: "🔍",
  },
];

/* ═══════════════════════════════════════════════════════════
   PROJECT CARD
   ═══════════════════════════════════════════════════════════ */

const defaultTiltOptions = {
  max: 15,
  scale: 1.02,
  speed: 450,
  glare: true,
  "max-glare": 0.15,
};

function ProjectCard({
  project,
  index,
}: {
  project: ProjectData;
  index: number;
}) {
  return (
    <div className="w-full max-w-[360px] shrink-0">
      <motion.div
        className="w-full h-full"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
      >
        <Tilt options={defaultTiltOptions}>
          <div
            className="relative rounded-2xl p-[1px] overflow-hidden group"
            style={{
              background: `linear-gradient(135deg, ${project.accentColor}20, transparent 50%, ${project.accentColor}10)`,
            }}
          >
            {/* Hover glow border */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `linear-gradient(135deg, ${project.accentColor}40, transparent 40%, transparent 60%, ${project.accentColor}30)`,
              }}
            />

            {/* Card Content Area - Static Classes to Bypass JIT limits */}
            <div className="custom-card-container main-project-card">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{project.icon}</span>
                    <div
                      className="px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase"
                      style={{
                        background: `${project.accentColor}15`,
                        color: project.accentColor,
                        border: `1px solid ${project.accentColor}30`,
                      }}
                    >
                      {project.subtitle}
                    </div>
                  </div>
                  <h3 className="custom-card-title">
                    {project.title}
                  </h3>
                </div>

                {/* Card Number */}
                <span
                  className="text-[48px] font-black opacity-10 leading-none"
                  style={{ color: project.accentColor }}
                >
                  0{index + 1}
                </span>
              </div>

              {/* Description */}
              <p className="custom-card-description">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="custom-tags-container">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="custom-tag-badge"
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
        </Tilt>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECTS SECTION — Reference-aligned wrapper
   ═══════════════════════════════════════════════════════════ */

export default function Projects() {
  return (
    <section
      id="projects"
      className="px-10 sm:px-16 md:px-24 lg:px-32 sm:py-16 py-10 max-w-7xl mx-auto relative z-0"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="px-2"
      >
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">
          My work
        </p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] mt-2">
          Projects<span className="text-accent">.</span>
        </h2>
        <p className="mt-4 text-secondary text-[15px] max-w-3xl leading-[30px]">
          Each project represents a real-world challenge in cybersecurity
          operations — from building autonomous threat reasoning systems to
          deploying enterprise SIEM infrastructure.
        </p>
      </motion.div>

      <div className="mt-20 flex flex-wrap justify-center gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <Link
          href="/semester-projects"
          className="px-8 py-4 rounded-xl font-semibold text-[14px] tracking-wider uppercase bg-tertiary border border-accent/30 text-accent transition-all duration-300 hover:scale-105 hover:border-accent/60 hover:bg-accent/5 flex items-center gap-3 shadow-lg"
        >
          <span>Explore Academic & Coursework Projects</span>
          <span className="text-[16px]">→</span>
        </Link>
      </div>
    </section>
  );
}
