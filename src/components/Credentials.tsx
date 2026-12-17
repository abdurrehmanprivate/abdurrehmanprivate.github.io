"use client";

import { certifications, honors } from "@/data/site";
import { ArrowUpRight, Reveal, SectionHeader, SpotlightCard } from "./ui";

export default function Credentials() {
  return (
    <section id="credentials" className="section">
      <div className="container-x">
        <SectionHeader
          index="04"
          eyebrow="Credentials"
          title={
            <>
              Certified, verified,
              <br />
              <span className="text-muted">and on the Dean&apos;s List.</span>
            </>
          }
        />

        {/* Honors */}
        <div className="grid md:grid-cols-2 gap-5 mb-14">
          {honors.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.08} className="flex">
              <SpotlightCard className="p-7 md:p-8 w-full flex flex-col">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11.5px] text-muted">{h.date}</span>
                  <span className="font-mono text-[11px] text-dim">{h.org}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{h.title}</h3>
                <p className="mt-3 text-[14.5px] text-fg/70 leading-relaxed">{h.details}</p>
                <div className="mt-auto pt-6">
                  <span className="inline-flex items-center rounded-lg border border-signal/30 bg-signal/[0.08] px-3 py-1.5 font-mono text-[13px] text-signal">
                    {h.metric}
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Certifications ledger */}
        <Reveal>
          <div className="panel overflow-hidden">
            <div className="hidden md:grid grid-cols-[1fr_170px_110px_120px] gap-6 px-7 h-11 items-center border-b border-line font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
              <span>Certification</span>
              <span>Issuer</span>
              <span>Date</span>
              <span className="text-right">Status</span>
            </div>
            <ul>
              {certifications.map((c) => (
                <li
                  key={c.title}
                  className="group grid md:grid-cols-[1fr_170px_110px_120px] gap-x-6 gap-y-1.5 px-6 md:px-7 py-5 border-b border-line last:border-b-0 hover:bg-white/[0.02] transition-colors"
                >
                  <div>
                    <div className="font-medium text-[15.5px] text-fg flex flex-wrap items-center gap-2">
                      {c.title}
                      {c.badge && (
                        <span className="chip !text-amber !border-amber/30 !py-1">{c.badge}</span>
                      )}
                    </div>
                    <p className="mt-1.5 text-[13.5px] text-muted leading-relaxed">{c.details}</p>
                  </div>
                  <div className="text-[14px] text-fg/80 md:pt-0.5">
                    <span className="md:hidden font-mono text-[11px] text-dim mr-2">issuer</span>
                    {c.issuer}
                  </div>
                  <div className="font-mono text-[12.5px] text-muted md:pt-1">{c.date}</div>
                  <div className="md:text-right md:pt-0.5">
                    {c.verificationUrl ? (
                      <a
                        href={c.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] text-signal hover:text-signal-2"
                      >
                        Verify <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[12px] text-dim">earned</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
