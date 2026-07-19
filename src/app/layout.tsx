import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdur Rehman | Cybersecurity Portfolio",
  description:
    "BS Cybersecurity graduate from FAST-NUCES (graduated June 2026), specializing in SOC operations, security automation, and digital forensics. Explore my experience, projects, and technical expertise.",
  keywords: [
    "Abdur Rehman",
    "Cybersecurity",
    "SOC",
    "FAST-NUCES",
    "Portfolio",
    "Security Automation",
    "Digital Forensics",
  ],
  authors: [{ name: "Abdur Rehman" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`}>
      <body className="flex flex-col bg-hero-bg text-white">{children}</body>
    </html>
  );
}
