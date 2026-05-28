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
        <section id="contact" className="pb-20 pt-2 w-full flex justify-center">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <h2 className="text-white font-black md:text-[40px] sm:text-[34px] xs:text-[28px] text-[24px]">
              Get In <span className="teal-gradient">Touch.</span>
            </h2>
            <p className="mt-4 text-secondary text-[15px] max-w-xl leading-[30px]">
              Open to cybersecurity opportunities, research collaborations, and
              security consulting engagements.
            </p>
            <div className="flex justify-center items-center" style={{ marginTop: "12px" }}>
              {/* LinkedIn Button */}
              <a
                href="https://www.linkedin.com/in/abdur-rehman-profile"
                target="_blank"
                rel="noopener noreferrer"
                className="custom-button flex items-center gap-2 hover:border-[#0077b5] hover:bg-[#0077b5]/10 transition-all duration-300"
                style={{ borderColor: "rgba(0, 119, 181, 0.4)", color: "#00a0dc" }}
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}