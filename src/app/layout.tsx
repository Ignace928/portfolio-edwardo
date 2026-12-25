import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_NAME, SITE_URL, DEFAULT_LOCALE, AUTHOR, DESCRIPTION } from "@/core/constants";
import "./globals.css";

export const normal = localFont({
  src: "./font/inter/Inter-VariableFont_opsz,wght.ttf",
  weight: "400 500 600 700 800 900",
  variable: "--font-inter",
  display: "swap",
});

export const writer = localFont({
  src: "./font/normi/PlaywriteIN-VariableFont_wght.ttf",
  weight: "400 500 600 700 800 900",
  variable: "--font-writer",
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: AUTHOR,
  url: SITE_URL,
  jobTitle: "Développeur Fullstack JS / Ingénieur Logiciel",
  worksFor: {
    "@type": "Organization",
    name: "Freelance",
  },
  sameAs: [
    "https://github.com/EdwardoIgnace",
    "https://linkedin.com/in/edwardo-ignace",
  ],
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Electron",
    "Microservices",
    "BI",
    "SQLite",
  ],
};

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | ${AUTHOR}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  openGraph: {
    title: `${SITE_NAME} | ${AUTHOR}`,
    description: DESCRIPTION,
    siteName: SITE_NAME,
    locale: DEFAULT_LOCALE,
    type: "profile",
    url: SITE_URL,
  },
  keywords: [
    "portfolio",
    "Edwardo Ignace",
    "Ignace",
    "Edwardo",
    "Développeur",
    "Fullstack",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Malagasy",
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  other: {
    "schema.org": JSON.stringify(jsonLd),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${normal.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}