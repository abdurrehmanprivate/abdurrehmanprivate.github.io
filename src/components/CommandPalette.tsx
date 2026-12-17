"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { navLinks, profile } from "@/data/site";

type Action = { id: string; label: string; hint: string; group: string; run: () => void };

export const OPEN_PALETTE_EVENT = "open-command-palette";

const HINTS: Record<string, string> = {
  experience: "Roles · LMKR, SNSKIES, ITSOLERA, FAST",
  projects: "SOCentriq, SOAR, De-Pwned, SIEM",
  arsenal: "Skills & tools",
  credentials: "Certifications & honors",
  contact: "Email, LinkedIn, GitHub",
};

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const go = useCallback(
    (id: string) => {
      if (window.location.pathname !== "/") window.location.assign(`/#${id}`);
      else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    },
    [],
  );

  const actions: Action[] = useMemo(
    () => [
      { id: "top", label: "Home", hint: "Jump to top", group: "Navigate", run: () => go("top") },
      ...navLinks.map((l) => ({
        id: l.id,
        label: l.label,
        hint: HINTS[l.id] ?? `Jump to ${l.label.toLowerCase()}`,
        group: "Navigate",
        run: () => go(l.id),
      })),
      { id: "github-live", label: "GitHub activity", hint: "Live repositories", group: "Navigate", run: () => go("github") },
      { id: "semester", label: "Semester projects", hint: "Academic coursework", group: "Pages", run: () => router.push("/semester-projects") },
      {
        id: "copy-email",
        label: copied ? "Email copied" : "Copy email address",
        hint: profile.email,
        group: "Contact",
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      { id: "gh", label: "Open GitHub", hint: "github.com/" + profile.githubUser, group: "Contact", run: () => window.open(profile.github, "_blank", "noopener") },
      { id: "li", label: "Open LinkedIn", hint: "linkedin.com", group: "Contact", run: () => window.open(profile.linkedin, "_blank", "noopener") },
    ],
    [go, router, copied],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.hint} ${a.group}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQuery("");
        setActive(0);
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => {
      setQuery("");
      setActive(0);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);


  const runAt = (i: number) => {
    const a = filtered[i];
    if (!a) return;
    a.run();
    if (a.id !== "copy-email") setOpen(false);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((v) => Math.min(v + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((v) => Math.max(v - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(active);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="panel relative w-full max-w-xl overflow-hidden shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center gap-3 px-4 border-b border-line">
              <span className="font-mono text-signal">❯</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                autoFocus
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                className="flex-1 h-14 bg-transparent outline-none focus-visible:outline-none text-[15px] placeholder:text-dim"
                aria-label="Search commands"
              />
              <span className="kbd">esc</span>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-dim text-sm">No matches.</li>}
              {filtered.map((a, i) => {
                const header = i === 0 || filtered[i - 1].group !== a.group ? a.group : null;
                return (
                  <li key={a.id}>
                    {header && <div className="px-3 pt-3 pb-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">{header}</div>}
                    <button
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => runAt(i)}
                      className={`w-full flex items-center justify-between gap-4 px-3 h-11 rounded-lg text-left text-sm transition-colors ${
                        i === active ? "bg-signal/10 text-fg" : "text-muted"
                      }`}
                    >
                      <span>{a.label}</span>
                      <span className="font-mono text-[11px] text-dim truncate">{a.hint}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
