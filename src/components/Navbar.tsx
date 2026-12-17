"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile } from "@/data/site";
import { OPEN_PALETTE_EVENT } from "./CommandPalette";

export default function Navbar({ variant = "home" }: { variant?: "home" | "page" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const isMac = useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => true,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const href = (id: string) => (variant === "home" ? `#${id}` : `/#${id}`);
  const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-4 pt-3">
      <nav
        className={`mx-auto max-w-[1200px] flex items-center justify-between h-14 pl-3 pr-2 rounded-2xl border transition-all duration-500 ${
          scrolled || open
            ? "bg-ink-2/75 backdrop-blur-xl border-line-strong shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]"
            : "bg-transparent border-transparent"
        }`}
        aria-label="Primary"
      >
        <Link href={variant === "home" ? "#top" : "/"} className="flex items-center gap-2.5 group" aria-label="Home">
          <span className="relative w-8 h-8 grid place-items-center rounded-lg border border-signal/30 bg-signal/10 font-mono text-[12px] font-semibold text-signal transition group-hover:bg-signal/20">
            AR
          </span>
          <span className="hidden sm:block font-medium tracking-tight">{profile.name}</span>
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={href(l.id)}
                className={`relative px-3.5 h-9 inline-flex items-center rounded-lg text-[13.5px] transition-colors ${
                  active === l.id ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-white/[0.06] border border-line"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={openPalette}
            className="hidden sm:inline-flex items-center gap-2 h-9 pl-3 pr-2 rounded-lg border border-line-strong bg-white/[0.03] text-[12.5px] text-muted hover:text-fg hover:border-signal/40 transition"
            aria-label="Open command palette"
          >
            Search
            <span className="kbd">{isMac ? "⌘" : "Ctrl"} K</span>
          </button>
          <a href={href("contact")} className="hidden md:inline-flex btn btn-primary !h-9 !px-3.5 !text-[13px] !rounded-lg">
            Let&apos;s talk
          </a>
          <button
            className="md:hidden w-10 h-10 grid place-items-center rounded-lg text-fg"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="relative w-5 h-3">
              <span className={`absolute left-0 w-5 h-[1.5px] bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 w-5 h-[1.5px] bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-auto max-w-[1200px] mt-2 panel bg-ink-2/[0.97] p-2 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.9)]"
          >
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={href(l.id)}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-4 h-12 rounded-xl text-fg/90 hover:bg-white/5"
              >
                {l.label}
                <span className="font-mono text-[11px] text-dim">#{l.id}</span>
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                openPalette();
              }}
              className="w-full flex items-center justify-between px-4 h-12 rounded-xl text-muted hover:bg-white/5"
            >
              Search & commands <span className="kbd">⌘K</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
