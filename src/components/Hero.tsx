"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile, focusAreas } from "@/data/site";
import { ArrowRight, GitHubIcon, LinkedInIcon } from "./ui";

const ThreatGlobe = dynamic(() => import("./ThreatGlobe"), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

/* ── Terminal ─────────────────────────────────────────────── */

const SCRIPT: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: ["abdur-rehman  ·  soc analyst & security engineer"] },
  { cmd: "cat focus.txt", out: ["detection engineering · SIEM · SOAR · DFIR"] },
  { cmd: "grep -c alert triage.log", out: ["triaged, enriched, escalated: ok"] },
];

function Terminal() {
  const reduce = useReducedMotion();
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (reduce || line >= SCRIPT.length) return;
    const cmd = SCRIPT[line].cmd;
    if (chars < cmd.length) {
      const id = setTimeout(() => setChars((c) => c + 1), 55 + Math.random() * 45);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setLine((l) => l + 1);
      setChars(0);
    }, 650);
    return () => clearTimeout(id);
  }, [line, chars, reduce]);

  const current = reduce ? SCRIPT.length : line;

  return (
    <div className="panel overflow-hidden text-left font-mono text-[12.5px] leading-relaxed shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2 px-4 h-9 border-b border-line">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 text-dim text-[11px]">analyst@soc: ~</span>
      </div>
      <div className="px-4 py-3.5 min-h-[132px]">
        {SCRIPT.map((s, i) => {
          if (i > current) return null;
          const typing = i === current;
          return (
            <div key={s.cmd} className="mb-1.5">
              <div>
                <span className="text-signal">❯</span>{" "}
                <span className="text-fg">{typing ? s.cmd.slice(0, chars) : s.cmd}</span>
                {typing && <span className="inline-block w-[7px] h-[14px] -mb-[2px] ml-0.5 bg-signal animate-blink" />}
              </div>
              {!typing && s.out.map((o) => <div key={o} className="text-muted pl-4">{o}</div>)}
            </div>
          );
        })}
        {current >= SCRIPT.length && (
          <div>
            <span className="text-signal">❯</span>{" "}
            <span className="inline-block w-[7px] h-[14px] -mb-[2px] bg-signal animate-blink" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Simulated event feed under the globe ─────────────────── */

const EVENTS = [
  { sev: "HIGH", text: "ssh brute-force from 185.220.x.x", act: "blocked" },
  { sev: "MED", text: "impossible-travel login: Lagos → ISB", act: "escalated" },
  { sev: "LOW", text: "known-bad domain in DNS query", act: "enriched" },
  { sev: "HIGH", text: "phishing URL clicked on 3 hosts", act: "correlated" },
  { sev: "MED", text: "privileged account off-hours auth", act: "triaged" },
  { sev: "LOW", text: "port scan against DMZ subnet", act: "logged" },
];

function EventFeed() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % EVENTS.length), 2600);
    return () => clearInterval(id);
  }, []);
  const visible = [0, 1, 2].map((k) => EVENTS[(i + k) % EVENTS.length]);
  const color = (s: string) => (s === "HIGH" ? "text-danger" : s === "MED" ? "text-amber" : "text-signal");

  return (
    <div className="panel px-4 py-3 font-mono text-[11px] w-full max-w-[380px]">
      <div className="flex items-center justify-between text-dim mb-2">
        <span className="flex items-center gap-2">
          <span className="live-dot" /> event stream
        </span>
        <span>simulated</span>
      </div>
      <ul className="space-y-1.5">
        {visible.map((e, k) => (
          <motion.li
            key={`${i}-${k}`}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: k === 0 ? 1 : 0.55, x: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2.5"
          >
            <span className={`${color(e.sev)} w-9 shrink-0`}>{e.sev}</span>
            <span className="text-fg/90 truncate">{e.text}</span>
            <span className="ml-auto text-dim shrink-0">{e.act}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ── Hero ─────────────────────────────────────────────────── */

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay: d, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center pt-28 pb-16 lg:pt-24 overflow-hidden">
      <div className="container-x grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-6 items-center">
        {/* Copy */}
        <div className="relative z-10">
          <motion.div {...rise(0.05)} className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/[0.03] pl-3 pr-4 h-8 text-[12.5px]">
            <span className="live-dot" />
            <span className="text-muted">
              <span className="text-fg">BS Cybersecurity</span> · FAST-NUCES &apos;26 · {profile.location}
            </span>
          </motion.div>

          <motion.h1
            {...rise(0.15)}
            className="mt-7 text-[clamp(3rem,9vw,6.5rem)] font-semibold tracking-[-0.055em] leading-[0.92]"
          >
            Abdur
            <br />
            <span className="text-gradient">Rehman.</span>
          </motion.h1>

          <motion.p {...rise(0.25)} className="mt-6 text-lg md:text-xl text-fg/90 max-w-xl leading-snug">
            {profile.role}. I build the pipelines that turn raw telemetry into decisions an analyst can act on.
          </motion.p>

          <motion.p {...rise(0.32)} className="mt-4 text-muted max-w-xl leading-relaxed">
            {profile.summary}
          </motion.p>

          <motion.div {...rise(0.4)} className="mt-6 flex flex-wrap gap-2">
            {focusAreas.map((f) => (
              <span key={f} className="chip">
                <span className="w-1 h-1 rounded-full bg-signal" />
                {f}
              </span>
            ))}
          </motion.div>

          <motion.div {...rise(0.48)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              View my work <ArrowRight />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
            <div className="flex items-center gap-1 ml-1">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-11 h-11 grid place-items-center rounded-xl text-muted hover:text-fg hover:bg-white/5 transition">
                <GitHubIcon className="w-5 h-5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-11 h-11 grid place-items-center rounded-xl text-muted hover:text-fg hover:bg-white/5 transition">
                <LinkedInIcon className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div {...rise(0.6)} className="mt-10 max-w-md hidden sm:block">
            <Terminal />
          </motion.div>
        </div>

        {/* Globe */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[380px] sm:h-[480px] lg:h-[640px] -mx-5 sm:mx-0"
        >
          <div className="absolute inset-[12%] rounded-full bg-signal/10 blur-[80px]" aria-hidden />
          <ThreatGlobe />
          <div className="pointer-events-none absolute top-4 left-4 sm:left-8 font-mono text-[10.5px] text-dim leading-5 hidden sm:block">
            <div className="text-signal/80">◉ node: islamabad</div>
            <div>33.68°N 73.05°E</div>
          </div>
          <div className="absolute bottom-0 right-0 sm:right-4 left-0 sm:left-auto flex justify-center sm:block px-5 sm:px-0">
            <EventFeed />
          </div>
        </motion.div>
      </div>

      <a
        href="#experience"
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-dim hover:text-signal transition font-mono text-[10px] tracking-[0.2em] uppercase"
        aria-label="Scroll to experience"
      >
        scroll
        <span className="w-px h-8 bg-linear-to-b from-current to-transparent" />
      </a>
    </section>
  );
}
