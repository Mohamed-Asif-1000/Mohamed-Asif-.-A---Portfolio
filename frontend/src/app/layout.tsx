import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { syne, jetBrainsMono, spaceGrotesk } from "@/lib/fonts";
import GlobalBackground from "@/components/ui/GlobalBackground";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Assistant from "@/components/ui/Assistant";
import { Analytics } from "@vercel/analytics/next";
import { siteUrl } from "@/lib/site";
import { fetchHero, resolveMediaUrl } from "@/lib/api";
import type { HeroProfile } from "@/types/api";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mohamed Asif A | Python Django Full Stack Developer",
    template: "%s | Mohamed Asif A",
  },
  description:
    "Portfolio of Mohamed Asif A - Python Django Full Stack Developer specializing in Django, React, Next.js, PostgreSQL and modern web development.",
  applicationName: "Mohamed Asif A Portfolio",
  keywords: [
    "Mohamed Asif",
    "Python Developer",
    "Django Developer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
    "Kerala",
  ],
  authors: [{ name: "Mohamed Asif A", url: siteUrl }],
  creator: "Mohamed Asif A",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Mohamed Asif A | Python Django Full Stack Developer",
    description:
      "Building modern web applications using Python, Django, React and Next.js.",
    url: siteUrl,
    siteName: "Mohamed Asif A",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Asif A | Python Django Full Stack Developer",
    description:
      "Building modern web applications using Python, Django, React and Next.js.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1e",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

async function getPersonStructuredData() {
  let hero: HeroProfile | null = null;
  try {
    hero = await fetchHero();
  } catch (error) {
    console.error("Failed to load hero for structured data:", error);
  }

  const sameAs = [
    hero?.github_url,
    hero?.linkedin_url,
    hero?.leetcode_url,
  ].filter((url): url is string => Boolean(url));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: hero?.name || "Mohamed Asif A",
    url: siteUrl,
    image: resolveMediaUrl(hero?.profile_image) || `${siteUrl}/opengraph-image`,
    jobTitle: hero?.roles?.[0] || "Python Django Full Stack Developer",
    description:
      hero?.bio_short ||
      "Backend-focused full stack developer specializing in Python, Django, REST APIs and React.",
    email: hero?.email ? `mailto:${hero.email}` : undefined,
    address: hero?.location
      ? { "@type": "PostalAddress", addressLocality: hero.location }
      : undefined,
    sameAs,
    knowsAbout: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "Next.js",
      "PostgreSQL",
      "Cloudinary",
    ],
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = await getPersonStructuredData();
  const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <html
      lang="en"
      className={`${syne.variable} ${jetBrainsMono.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="font-sans">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />

        {/* Particle Background */}
        <GlobalBackground />

        {/* Custom Glowing Cursor */}
        <Cursor />

        {/* Navigation Bar */}
        <Navbar />

        {/* Page Content - All Sections */}
        {children}

        {/* Footer */}
        <Footer />

        {/* Optional AI assistant widget (NEXT_PUBLIC_ENABLE_ASSISTANT) */}
        <Assistant />

        {/* Web analytics (only reports when deployed on Vercel) */}
        <Analytics />
      </body>
    </html>
  );
}
