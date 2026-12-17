"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/site";
import { ArrowUpRight, GitHubIcon, Reveal, SectionHeader, SpotlightCard, StarIcon } from "./ui";

interface Repo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

/* Shown on first paint and if the GitHub API is unreachable or rate-limited. */
const FALLBACK: Repo[] = [
  {
    name: "SOCentriq",
    description: "An agentic AI SOC platform with dynamic login anomaly scoring, Neo4j threat graphs and RL feedback.",
    html_url: `${profile.github}/SOCentriq`,
    language: "Python",
    stargazers_count: 0,
    pushed_at: "",
    fork: false,
  },
  {
    name: "de-pwned-registry",
    description: "Privacy-preserving decentralized credential breach registry, a Web3 alternative to Have I Been Pwned.",
    html_url: `${profile.github}/de-pwned-registry`,
    language: "JavaScript",
    stargazers_count: 0,
    pushed_at: "",
    fork: false,
  },
  {
    name: "abdurrehmanprivate.github.io",
    description: "This site: Next.js 16, Tailwind v4, React Three Fiber, statically exported to GitHub Pages.",
    html_url: `${profile.github}/abdurrehmanprivate.github.io`,
    language: "TypeScript",
    stargazers_count: 0,
    pushed_at: "",
    fork: false,
  },
];

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Solidity: "#AA6746",
  "C++": "#f34b7d",
  HTML: "#e34c26",
  Shell: "#89e051",
};

function timeAgo(iso: string) {
  if (!iso) return "";
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const units: [number, string][] = [
    [31536000, "y"],
    [2592000, "mo"],
    [86400, "d"],
    [3600, "h"],
    [60, "m"],
  ];
  for (const [secs, u] of units) if (s >= secs) return `${Math.floor(s / secs)}${u} ago`;
  return "just now";
}

export default function GitHubActivity() {
  const [repos, setRepos] = useState<Repo[]>(FALLBACK);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=12`, {
      signal: ctrl.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Repo[]) => {
        const list = data
          .filter((r) => !r.fork)
          .slice(0, 6)
          .map((r) => ({
            ...r,
            description: (r.description || FALLBACK.find((f) => f.name === r.name)?.description || null)
              ?.replace(/\s*—\s*/g, ", ") ?? null,
          }));
        if (list.length) {
          setRepos(list);
          setLive(true);
        }
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  return (
    <section id="github" className="section !pt-0">
      <div className="container-x">
        <SectionHeader
          index="05"
          eyebrow="Open source"
          title={
            <>
              Fresh from <span className="text-gradient">GitHub.</span>
            </>
          }
          lede={
            <>
              Pulled live from the GitHub API on every visit.{" "}
              <span className="font-mono text-[13px] text-dim">
                status: {live ? "synced" : "cached"}
              </span>
            </>
          }
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {repos.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.06} className="flex">
              <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="flex w-full group">
                <SpotlightCard className="p-6 w-full flex flex-col group-hover:border-line-strong transition-colors">
                  <div className="flex items-center gap-2.5 text-muted">
                    <GitHubIcon className="w-4 h-4" />
                    <span className="font-mono text-[12px] truncate">{profile.githubUser}/</span>
                    <ArrowUpRight className="w-4 h-4 ml-auto opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition text-signal" />
                  </div>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight break-all">{r.name}</h3>
                  <p className="mt-2 text-[13.5px] text-fg/65 leading-relaxed line-clamp-3">
                    {r.description || "No description yet."}
                  </p>
                  <div className="mt-auto pt-5 flex items-center gap-4 font-mono text-[11.5px] text-muted">
                    {r.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: LANG_COLORS[r.language] ?? "#8a9aa3" }} />
                        {r.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <StarIcon /> {r.stargazers_count}
                    </span>
                    {r.pushed_at && <span className="ml-auto text-dim">{timeAgo(r.pushed_at)}</span>}
                  </div>
                </SpotlightCard>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex justify-center">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <GitHubIcon /> View full profile <ArrowUpRight />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
