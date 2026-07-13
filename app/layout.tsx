import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { PROFILE, LINKS, yearsSince } from "@/lib/data/profile";
import SmoothScroll from "@/components/system/SmoothScroll";
import Preloader from "@/components/system/Preloader";
import Cursor from "@/components/system/Cursor";
import StatusBar from "@/components/system/StatusBar";
import SectionNav from "@/components/system/SectionNav";
import CommandPalette from "@/components/system/CommandPalette";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const TITLE = `${PROFILE.name} — ${PROFILE.role}`;
const DESCRIPTION = `Senior Software Engineer in ${PROFILE.location}. ${yearsSince()}+ years shipping enterprise WordPress platforms, AWS & Linux infrastructure, high-performance web systems, and solving complex development challenges.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://bhavik.id"),
  title: {
    default: TITLE,
    template: `%s — ${PROFILE.name}`,
  },
  description: DESCRIPTION,
  keywords: [
    "Bhavik Panchal",
    "Senior Software Engineer",
    "WordPress Developer",
    "PHP",
    "AWS",
    "Linux",
    "Ahmedabad",
    "India",
  ],
  authors: [{ name: PROFILE.name, url: "https://bhavik.id" }],
  creator: PROFILE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://bhavik.id",
    siteName: "bhavik.id",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#050608",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: "https://bhavik.id",
  email: `mailto:${PROFILE.email}`,
  telephone: PROFILE.phoneRaw,
  image: "https://bhavik.id/bhavik-portrait.jpg",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressCountry: "IN",
  },
  sameAs: [
    LINKS.github.url,
    LINKS.linkedin.url,
    LINKS.x.url,
    LINKS.mastodon.url,
    LINKS.wordpress.url,
    LINKS.dailydev.url,
  ],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Gujarat Technological University" },
    { "@type": "CollegeOrUniversity", name: "Gujarat University" },
  ],
  knowsAbout: [
    "WordPress",
    "PHP",
    "AWS",
    "Linux",
    "Node.js",
    "React",
    "MySQL",
    "Web Security",
    "Performance Optimization",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body suppressHydrationWarning>
        <div className="min-h-screen bg-bg font-sans text-ink antialiased">
          <script
            type="application/ld+json"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
          />
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SmoothScroll>
            <Preloader />
            <Cursor />
            <div className="noise" aria-hidden="true" />
            <StatusBar />
            <SectionNav />
            <CommandPalette />
            {children}
          </SmoothScroll>
        </div>
      </body>
    </html>
  );
}
