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
            <div className="flex flex-wrap justify-center items-center gap-4" style={{ marginTop: "12px" }}>
              {/* GitHub Button (Left) */}
              <a
                href="https://github.com/abdurrehmanprivate"
                target="_blank"
                rel="noopener noreferrer"
                className="custom-button flex items-center gap-2 hover:border-white hover:bg-white/10 transition-all duration-300"
                style={{ borderColor: "rgba(255, 255, 255, 0.2)", color: "#ffffff", backgroundColor: "#000000" }}
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>GitHub</span>
              </a>

              {/* LinkedIn Button (Center) */}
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

              {/* Email Me Button (Right) */}
              <a
                href="mailto:abdurrehmanprivate@gmail.com"
                className="custom-button flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 4.456v-9.356l4.623 4.9zm1.482 1.348l-1.481-1.57 1.48-1.57 3.396 3.606 3.396-3.606 1.48 1.57-1.481 1.57-3.395 3.606-3.395-3.606zm6.895-1.348l4.623-4.9v9.356l-4.623-4.456zm-5.753-4.41l5.753 6.108 5.753-6.108h-11.506zm11.506 11.506h-11.506l-4.623-4.456 1.481-1.57 3.142 3.337h11.506l3.142-3.337 1.481 1.57-4.623 4.456z"/>
                </svg>
                <span>Email Me</span>
              </a>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}