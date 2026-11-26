import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono"
});

export const metadata: Metadata = {
  title: "Arnav Sinha | Software & AI/ML Engineer",
  description:
    "Portfolio of Arnav Sinha — B.Tech CSE undergraduate at PES University (CGPA 8.32), former Generative AI Student Research Intern at NIT Patna, building full-stack, computer vision, and distributed AI systems.",
  metadataBase: new URL("https://arnavsinha20.vercel.app"),
  openGraph: {
    title: "Arnav Sinha | Software & AI/ML Engineer",
    description:
      "B.Tech CSE undergraduate (CGPA 8.32), NIT Patna Generative AI Research Intern, full-stack & AI systems builder.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${manrope.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
