"use client";

import { arsenal } from "@/data/site";
import { Reveal, SectionHeader, SpotlightCard } from "./ui";

const GLYPHS = ["◎", "⌬", "⌗", "⚑", "⌘"];

export default function Arsenal() {
  return (
    <section id="arsenal" className="section">
      <div className="container-x">
        <SectionHeader
          index="03"
          eyebrow="Arsenal"
          title={
            <>
              The toolkit, <span className="text-muted">grouped by mission.</span>
            </>
          }
          lede="Every tool here shows up in a role, a project or a certification above, not just a tutorial."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {arsenal.map((g, i) => (
            <Reveal
              key={g.group}
              delay={i * 0.06}
              className={`flex ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <SpotlightCard className="p-6 md:p-7 w-full">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 grid place-items-center rounded-lg border border-signal/25 bg-signal/[0.07] text-signal text-base" aria-hidden>
                    {GLYPHS[i % GLYPHS.length]}
                  </span>
                  <h3 className="text-[17px] font-semibold tracking-tight">{g.group}</h3>
                  <span className="ml-auto font-mono text-[11px] text-dim">{String(g.items.length).padStart(2, "0")}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span key={t} className="chip !text-[12px] !py-[7px] hover:!border-signal/40 hover:!text-fg transition-colors">
                      {t}
                    </span>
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
