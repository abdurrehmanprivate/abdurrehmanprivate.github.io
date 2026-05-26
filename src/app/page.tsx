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

      {/* Content sections */}
      <div className="relative z-0 bg-hero-bg">
        <Experience />
        <Certifications />
        <Projects />

        {/* Contact */}
        <section id="contact" className="custom-section-padding">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <h2 className="text-white font-black md:text-[40px] sm:text-[34px] xs:text-[28px] text-[24px]">
              Get In <span className="teal-gradient">Touch.</span>
            </h2>
            <p className="mt-4 text-secondary text-[15px] max-w-xl leading-[30px]">
              Open to cybersecurity opportunities, research collaborations, and
              security consulting engagements.
            </p>
            <a
              href="mailto:abdurrehmanprivate@gmail.com"
              className="custom-button mt-10"
            >
              Say Hello
            </a>
          </div>
        </section>

        <footer className="text-center py-12 border-t border-white/5 px-6 mt-8 relative z-10">
          <p className="text-secondary text-sm tracking-wider opacity-60">
            Abdur Rehman &bull; BS Cybersecurity Student at FAST-NUCES Islamabad
          </p>
        </footer>
      </div>
    </main>
  );
}