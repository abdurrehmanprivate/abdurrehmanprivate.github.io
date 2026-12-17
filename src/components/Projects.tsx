"use client";

import Link from "next/link";
import { projects, type Project } from "@/data/site";
import { ArrowRight, ArrowUpRight, CheckIcon, GitHubIcon, Reveal, SectionHeader, SpotlightCard } from "./ui";

function RepoLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="relative z-10 inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-line-strong text-[12.5px] text-fg/90 hover:border-signal/50 hover:text-signal transition"
    >
      <GitHubIcon className="w-3.5 h-3.5" /> Source <ArrowUpRight className="w-3.5 h-3.5" />
    </a>
  );
}

function Pipeline({ steps }: { steps: string[] }) {
  return (
    <div className="mt-7 rounded-xl border border-line bg-black/30 p-4 font-mono text-[11px]">
      <div className="text-dim mb-3">{"// data flow"}</div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0">
        {steps.map((s, i) => (
          <div key={s} className="flex sm:flex-1 items-center">
            <div className="flex-1 sm:flex-none rounded-lg border border-signal/25 bg-signal/[0.06] px-3 py-2 text-signal-2 whitespace-nowrap">
              <span className="text-dim mr-1.5">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </div>
            {i < steps.length - 1 && (
              <div className="hidden sm:block relative flex-1 h-px mx-2 bg-line-strong overflow-hidden">
                <span className="absolute inset-y-0 w-6 bg-linear-to-r from-transparent via-signal to-transparent animate-[flow_2.2s_linear_infinite]" style={{ animationDelay: `${i * 0.4}s` }} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <SpotlightCard className="p-7 md:p-9 w-full flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{p.kicker}</p>
          <h3 className="mt-3 text-3xl md:text-4xl font-semibold tracking-[-0.03em]">{p.title}</h3>
        </div>
        {p.githubUrl && <RepoLink url={p.githubUrl} />}
      </div>
      <p className="mt-5 text-fg/75 leading-relaxed max-w-2xl">{p.description}</p>

      {p.highlights && (
        <ul className="mt-6 grid sm:grid-cols-2 gap-3">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-[13.5px] leading-relaxed text-fg/80">
              <CheckIcon className="w-4 h-4 mt-0.5 shrink-0 text-signal" />
              {h}
            </li>
          ))}
        </ul>
      )}

      {p.pipeline && <Pipeline steps={p.pipeline} />}

      <div className="mt-auto pt-7 flex flex-wrap items-center gap-2">
        {p.tags.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
        {p.note && (
          <span className="chip !text-signal !border-signal/30 ml-auto">
            <CheckIcon className="w-3 h-3" /> {p.note}
          </span>
        )}
      </div>
    </SpotlightCard>
  );
}

function ProjectCard({ p, i, wide }: { p: Project; i: number; wide?: boolean }) {
  if (wide) {
    return (
      <SpotlightCard className="p-7 md:p-8 w-full grid lg:grid-cols-[1fr_1.4fr] gap-6 lg:gap-12 items-start">
        <div>
          <div className="flex items-center gap-3">
            <p className="eyebrow">{p.kicker}</p>
            <span className="font-mono text-[11px] text-dim">{String(i + 2).padStart(2, "0")}</span>
          </div>
          <h3 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight">{p.title}</h3>
          {p.githubUrl && (
            <div className="mt-5">
              <RepoLink url={p.githubUrl} />
            </div>
          )}
        </div>
        <div>
          <p className="text-[14.5px] text-fg/70 leading-relaxed">{p.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </div>
      </SpotlightCard>
    );
  }
  return (
    <SpotlightCard className="p-7 flex flex-col h-full w-full">
      <div className="flex items-start justify-between gap-3">
        <p className="eyebrow">{p.kicker}</p>
        <span className="font-mono text-[11px] text-dim">{String(i + 2).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h3>
      <p className="mt-3 text-[14.5px] text-fg/70 leading-relaxed">{p.description}</p>
      <div className="mt-auto pt-6 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>
      {p.githubUrl && (
        <div className="mt-5">
          <RepoLink url={p.githubUrl} />
        </div>
      )}
    </SpotlightCard>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeader
          index="02"
          eyebrow="Selected work"
          title={
            <>
              Systems that <span className="text-gradient">detect, enrich</span>
              <br className="hidden sm:block" /> and respond.
            </>
          }
          lede="Real-world SOC problems, from an autonomous AI-driven SOC to SOAR playbooks and tamper-proof breach intelligence."
        />

        <div className="grid lg:grid-cols-3 gap-5">
          {featured && (
            <Reveal className="lg:col-span-2 lg:row-span-2 flex">
              <FeaturedCard p={featured} />
            </Reveal>
          )}
          {rest.map((p, i) => (
            <Reveal
              key={p.title}
              delay={0.08 * (i + 1)}
              className={`flex ${i === rest.length - 1 && rest.length % 2 === 1 ? "lg:col-span-3" : ""}`}
            >
              <ProjectCard p={p} i={i} wide={i === rest.length - 1 && rest.length % 2 === 1} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Link
            href="/semester-projects"
            className="group panel flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 md:px-8 hover:border-signal/40 transition-colors"
          >
            <div>
              <p className="eyebrow">Academic archive</p>
              <p className="mt-2 text-lg md:text-xl font-medium">
                7 more semester projects: secure e-voting, malware ML, SSD forensics, IoT edge security…
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-signal font-medium shrink-0">
              Explore coursework <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
