import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Signals from "@/components/Signals";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Arsenal from "@/components/Arsenal";
import Credentials from "@/components/Credentials";
import GitHubActivity from "@/components/GitHubActivity";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";

export default function Home() {
  return (
    <>
      <Navbar />
      <CommandPalette />
      <main>
        <Hero />
        <Signals />
        <Experience />
        <Projects />
        <Arsenal />
        <Credentials />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
