"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { academicProjects } from "@/data/site";
import { Reveal, SpotlightCard } from "./ui";

export default function AcademicGrid() {
  const categories = useMemo(() => ["All", ...academicProjects.map((p) => p.category)], []);
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? academicProjects : academicProjects.filter((p) => p.category === filter);

  return (
    <section className="pb-28">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <Link href="/" className="font-mono text-[12px] text-muted hover:text-signal transition">
            ← cd ~/portfolio
          </Link>
          <p className="eyebrow mt-8">Academic archive · FAST-NUCES Islamabad</p>
          <h1 className="mt-4 text-5xl md:text-7xl font-semibold tracking-[-0.045em] leading-[0.98]">
            Semester <span className="text-gradient">projects.</span>
          </h1>
          <p className="mt-6 text-muted text-lg leading-relaxed">
            Cryptographic protocols, Web3 architectures, malware analysis and forensic tooling built across my BS
            Cybersecurity coursework.
          </p>
        </Reveal>

        <Reveal className="mt-10 -mx-5 px-5 sm:mx-0 sm:px-0 flex sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible [scrollbar-width:none]" delay={0.1}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`h-9 px-3.5 shrink-0 rounded-full border text-[12.5px] transition ${
                filter === c
                  ? "border-signal/50 bg-signal/10 text-signal"
                  : "border-line-strong text-muted hover:text-fg hover:border-line-strong"
              }`}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {list.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.06} className="flex">
              <SpotlightCard className="p-7 md:p-8 w-full flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <p className="eyebrow">{p.category}</p>
                  <span className="font-mono text-[11px] text-dim shrink-0">{p.course.split(" ")[0]}</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h2>
                <p className="mt-1 text-[13px] text-muted">{p.course}</p>
                <p className="mt-4 text-fg/85 italic">&ldquo;{p.tagline}&rdquo;</p>
                <p className="mt-3 text-[14.5px] text-fg/65 leading-relaxed">{p.description}</p>

                <div className="mt-6 rounded-xl border border-signal/20 bg-signal/[0.05] p-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-signal">Outcome</p>
                  <p className="mt-1.5 text-[13.5px] text-fg/85 leading-relaxed">{p.metrics}</p>
                </div>

                <div className="mt-auto pt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
