import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/site";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

const description =
  "Abdur Rehman: SOC Analyst and security engineer. BS Cybersecurity graduate from FAST-NUCES (June 2026) working on SIEM engineering, detection pipelines, SOAR automation and digital forensics.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: "Abdur Rehman | SOC Analyst & Security Engineer",
    template: "%s | Abdur Rehman",
  },
  description,
  keywords: [
    "Abdur Rehman",
    "SOC Analyst",
    "Cybersecurity",
    "Detection Engineering",
    "SIEM",
    "Wazuh",
    "SOAR",
    "Digital Forensics",
    "FAST-NUCES",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.site,
    title: "Abdur Rehman | SOC Analyst & Security Engineer",
    description,
    siteName: "Abdur Rehman",
  },
  twitter: {
    card: "summary",
    title: "Abdur Rehman | SOC Analyst & Security Engineer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#05070a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.site,
  jobTitle: profile.role,
  alumniOf: "FAST-NUCES Islamabad",
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="min-h-screen antialiased">
        <div className="backdrop" aria-hidden />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
