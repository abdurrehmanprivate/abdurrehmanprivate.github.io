"use client";

import { experiences } from "@/data/site";
import { Reveal, SectionHeader } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeader
          index="01"
          eyebrow="Experience"
          title={
            <>
              Blue team by trade,
              <br />
              <span className="text-muted">red team by training.</span>
            </>
          }
          lede="From live enterprise SOC shifts to penetration testing client networks and teaching 300+ students to do the same."
        />

        <ol className="relative">
          {/* rail */}
          <span className="absolute left-[7px] md:left-[calc(220px+7px)] top-2 bottom-2 w-px bg-linear-to-b from-signal/60 via-line-strong to-transparent" aria-hidden />

          {experiences.map((e, i) => (
            <li key={e.title + e.company} className="relative grid md:grid-cols-[220px_1fr] gap-x-10 pb-12 last:pb-0">
              <Reveal delay={i * 0.05} className="pl-8 md:pl-0 md:pt-1">
                <div className="font-mono text-[12px] text-muted">{e.date}</div>
                {e.current && (
                  <div className="mt-2 inline-flex items-center gap-2 text-[11px] font-mono text-signal">
                    <span className="live-dot !w-1.5 !h-1.5" /> current
                  </div>
                )}
              </Reveal>

              <span
                className={`absolute left-0 md:left-[220px] top-1.5 w-[15px] h-[15px] rounded-full border-2 ${
                  e.current ? "border-signal bg-signal/30" : "border-line-strong bg-ink"
                }`}
                aria-hidden
              />

              <Reveal delay={i * 0.05 + 0.05} className="pl-8 md:pl-0 mt-2 md:mt-0">
                <div className="panel p-6 md:p-7 hover:border-line-strong transition-colors">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-xl md:text-[1.4rem] font-semibold tracking-tight">{e.title}</h3>
                    <span className="text-signal text-[14px] font-medium">{e.company}</span>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[14.5px] leading-relaxed text-fg/75">
                        <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rotate-45 bg-signal/60" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {e.tags.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
