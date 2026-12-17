"use client";

import { stats, arsenal } from "@/data/site";
import { Reveal } from "./ui";

/* Stat strip + scrolling tool marquee directly under the hero. */
export default function Signals() {
  const tools = arsenal.flatMap((g) => g.items);
  return (
    <section aria-label="Highlights" className="relative">
      <div className="container-x">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-[18px] overflow-hidden border border-line bg-line">
            {stats.map((s) => (
              <div key={s.label} className="bg-ink-2/95 px-5 py-6 md:px-7 md:py-8">
                <div className="text-3xl md:text-[2.6rem] font-semibold tracking-[-0.04em] text-fg">{s.value}</div>
                <div className="mt-2 text-[13px] text-muted leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-10 marquee-mask overflow-hidden" aria-hidden>
        <div className="flex w-max gap-3 animate-marquee hover:[animation-play-state:paused]">
          {[...tools, ...tools].map((t, i) => (
            <span key={i} className="chip !text-[12px] !py-2 !px-3.5">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
