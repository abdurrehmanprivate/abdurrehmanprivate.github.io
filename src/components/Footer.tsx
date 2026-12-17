import { profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[12px] text-dim">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-signal" /> all systems nominal · press <span className="kbd">⌘K</span>
        </span>
      </div>
    </footer>
  );
}
