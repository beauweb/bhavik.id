import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import { PROFILE, LINKS } from "@/lib/data/profile";
import { SEO } from "@/lib/data/seo";
import SmoothScroll from "@/components/system/SmoothScroll";
import Preloader from "@/components/system/Preloader";
import Cursor from "@/components/system/Cursor";
import StatusBar from "@/components/system/StatusBar";
import SectionNav from "@/components/system/SectionNav";
import CommandPalette from "@/components/system/CommandPalette";
import WhatsAppCta from "@/components/system/WhatsAppCta";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://bhavik.id"),
  title: {
    default: SEO.title,
    template: `%s | ${PROFILE.name}`,
  },
  description: SEO.description,
  keywords: [...SEO.keywords],
  authors: [{ name: PROFILE.name, url: "https://bhavik.id" }],
  creator: PROFILE.name,
  alternates: { canonical: "/" },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  openGraph: {
    type: "website",
    url: "https://bhavik.id",
    siteName: "bhavik.id",
    title: SEO.title,
    description: SEO.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.title,
    description: SEO.description,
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
  other: {
    "deployment-version": "responsive-seo-2026-07-14",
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
  alternateName: SEO.alternateNames,
  url: "https://bhavik.id",
  image: "https://bhavik.id/bhavik-software-engineer.png",
  jobTitle: "Senior Software Engineer & WordPress Architect",
  worksFor: {
    "@type": "Organization",
    name: "BOSC Tech Labs Private Limited",
  },
  description:
    "Senior Software Engineer & WordPress Architect specializing in Enterprise WordPress Platforms, AWS/Linux Cloud Infrastructure, and Web System Performance Optimization.",
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Gujarat Technological University", id: "GTU" },
    { "@type": "EducationalOrganization", name: "Gujarat University", id: "GU" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "India",
  },
  email: PROFILE.email,
  telephone: PROFILE.phoneRaw,
  knowsAbout: [
    ...SEO.contextualRoles,
    ...SEO.technicalCapabilities,
    "Enterprise WordPress Architecture",
    "AWS Cloud Systems",
    "Linux Server Hardening",
    "Core Web Vitals & PageSpeed Tracking",
    "RESTful API Integration",
    "Next.js",
    "PHP Backend Applications",
    "GitLab CI/CD Automation",
    "Shell Scripting & WP-CLI",
  ],
  sameAs: [
    LINKS.github.url,
    LINKS.linkedin.url,
    LINKS.x.url,
    LINKS.mastodon.url,
    LINKS.wordpress.url,
    LINKS.dailydev.url,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body suppressHydrationWarning>
        <div className="min-h-screen bg-bg font-sans text-ink antialiased">
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-PVECM3T7JQ"
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-PVECM3T7JQ');`}
          </Script>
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
            <WhatsAppCta />
            {children}
          </SmoothScroll>
        </div>
      </body>
    </html>
  );
}
