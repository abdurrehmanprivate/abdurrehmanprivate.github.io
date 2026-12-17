"use client";

import { useState } from "react";
import { profile } from "@/data/site";
import { ArrowUpRight, CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon, Reveal } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal>
          <div className="panel isolate relative overflow-hidden px-6 py-16 sm:px-12 md:py-24 text-center">
            <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden>
              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-signal/12 blur-[120px]" />
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(46,230,182,0.18) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                  maskImage: "radial-gradient(ellipse 60% 70% at 50% 40%, #000, transparent)",
                }}
              />
            </div>

            <p className="eyebrow inline-flex items-center gap-2">
              <span className="live-dot" /> 06 · Open channel
            </p>
            <h2 className="mt-6 text-[clamp(2.5rem,7vw,5.5rem)] font-semibold tracking-[-0.05em] leading-[0.95]">
              Let&apos;s secure
              <br />
              <span className="text-gradient">something together.</span>
            </h2>
            <p className="mt-6 text-muted text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Open to SOC and detection engineering roles, research collaborations and security consulting.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary !h-12 !px-6">
                <MailIcon /> Email me
              </a>
              <button onClick={copy} className="btn btn-ghost !h-12 font-mono !text-[13px]" aria-live="polite">
                {copied ? <CheckIcon className="w-4 h-4 text-signal" /> : <CopyIcon />}
                {copied ? "Copied to clipboard" : profile.email}
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <LinkedInIcon /> LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <GitHubIcon /> GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
