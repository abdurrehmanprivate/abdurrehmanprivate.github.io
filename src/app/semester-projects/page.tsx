import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import AcademicGrid from "@/components/AcademicGrid";

export const metadata: Metadata = {
  title: "Semester Projects",
  description:
    "Academic cybersecurity projects by Abdur Rehman at FAST-NUCES: secure e-voting, malware classification, SSD forensics, IoT edge security, Web3 breach registry and more.",
  alternates: { canonical: "/semester-projects" },
};

export default function SemesterProjects() {
  return (
    <>
      <Navbar variant="page" />
      <CommandPalette />
      <main className="pt-36 md:pt-44">
        <AcademicGrid />
      </main>
      <Footer />
    </>
  );
}
