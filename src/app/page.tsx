import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";

export default function Home() {
  return (
    <main className="relative z-0 min-h-screen bg-hero-bg">
      {/* Ambient Background Effects */}
      <div className="star-field" />
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />

      {/* Navigation */}
      <Navbar />

      {/* Hero — own stacking context */}
      <Hero />

      {/* Content sections — isolated stacking context */}
      <div className="relative z-0 bg-hero-bg">
        <Experience />
        <Certifications />
        <Projects />

        {/* Contact */}
        <section
          id="contact"
          className="px-10 sm:px-16 md:px-24 lg:px-32 sm:py-20 py-14 max-w-7xl mx-auto relative z-0"
        >
          <div className="flex flex-col items-center text-center px-4">
            <h2 className="text-white font-black md:text-[40px] sm:text-[34px] xs:text-[28px] text-[24px]">
              Get In <span className="teal-gradient">Touch.</span>
            </h2>
            <p className="mt-4 text-secondary text-[15px] max-w-xl leading-[30px]">
              Open to cybersecurity opportunities, research collaborations, and
              security consulting engagements.
            </p>
            <a
              href="mailto:abdurrehmanprivate@gmail.com"
              className="mt-10 inline-block px-10 py-4 rounded-xl font-semibold text-[14px] tracking-wider uppercase bg-tertiary border border-accent/30 text-accent transition-all duration-300 hover:scale-105 hover:border-accent/60 hover:bg-accent/5"
            >
              Say Hello
            </a>
          </div>
        </section>

        <footer className="text-center py-10 border-t border-white/5 px-10">
          <p className="text-secondary text-sm opacity-60">
            &copy; 2026 Abdur Rehman. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}