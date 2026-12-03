import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { NotebookNav } from "@/components/notebook-nav";
import { siteConfig } from "@/lib/data";
import "./notebook.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.website;
const defaultTitle = `${siteConfig.name} | ${siteConfig.role}`;
const portfolioKeywords = [
  siteConfig.role, "Python", "FastAPI", "RAG", "LangGraph",
  "Backend Engineer",
  "Next.js",
  "React.js",
  "TypeScript",
  "Node.js",
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "Developer Portfolio",
];

const heading = localFont({
  src: "./fonts/Kalam-Bold.ttf",
  variable: "--heading",
  weight: "700",
});
const hand = localFont({
  src: "./fonts/PatrickHand.ttf",
  variable: "--hand",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/apple-touch-icon.png",
  },
  description: siteConfig.description,
  keywords: portfolioKeywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: defaultTitle,
    description: siteConfig.description,
    siteName: `${siteConfig.name} Portfolio`,
    url: siteUrl,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: defaultTitle,
    description: siteConfig.description,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  email: siteConfig.email,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  telephone: siteConfig.phone,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Maharshi Dayanand University" },
  sameAs: [siteConfig.githubProfile, siteConfig.linkedinProfile],
  knowsAbout: [
    "Python", "FastAPI", "RAG", "LangGraph", "pgvector",
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "REST APIs",
    "Cloud Infrastructure",
    "AI Product Workflows",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${hand.variable}`}>
        <a href="#content" className="skip">Skip to content</a>
        <NotebookNav />
        {children}
        <footer><span>© {new Date().getFullYear()} Peeyush Kumar</span><a href="#top">Back to the cover ↑</a></footer>
        <Script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
