import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://www.ashanveymont.com";

const title = "Ashan Veymont — Builder of Compounding Systems";
const description =
  "Ashan Veymont is a systems architect, founder, and institution builder. He builds companies, private communities, and philanthropic institutions grounded in systems thinking, behavioral psychology, and long-term stewardship.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: SITE_URL,
    siteName: "Ashan Veymont",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@ashanveymont",
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

// JSON-LD Person schema — primary signal for Google Knowledge Graph entity resolution
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Ashan Veymont",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  description:
    "Systems architect, founder, and institution builder. Founder of Blackcrest Scaling and the Sovereign Chess Society. Arena FIDE Master.",
  jobTitle: "Founder & Systems Architect",
  nationality: {
    "@type": "Country",
    name: "Sri Lanka",
  },
  birthPlace: {
    "@type": "Place",
    name: "Ratnapura, Sri Lanka",
  },
  knowsAbout: [
    "Systems Thinking",
    "Revenue Infrastructure",
    "Behavioral Psychology",
    "Strategic Positioning",
    "Community Building",
    "Institution Building",
    "Decision Architecture",
    "Chess",
  ],
  sameAs: [
    "https://www.linkedin.com/in/ashanveymont",
    "https://www.chess.com/member/ashanveymont",
    "https://ratings.fide.com/profile/17600940",
    "https://twitter.com/ashanveymont",
    "https://www.instagram.com/ashanveymont",
    "https://www.crunchbase.com/person/ashan-veymont",
  ],
  founder: [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#blackcrest`,
      name: "Blackcrest Scaling",
      url: "https://blackcrestscaling.com",
      description:
        "Revenue infrastructure firm designing the systems that govern how founder-led companies generate, retain, and compound revenue.",
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#sovereign-chess`,
      name: "Sovereign Chess Society",
      url: "https://sovereignchesssociety.com",
      description:
        "An invitation-only private members network for founders, investors, and executives built around strategic thinking and long-term relationships.",
      location: {
        "@type": "Place",
        name: "Dubai, United Arab Emirates",
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#veymont-foundation`,
      name: "The Veymont Foundation",
      url: "https://theveymontfoundation.org",
      description:
        "A philanthropic institution committed to long-term initiatives in education, healthcare, and nutrition.",
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Ashan Veymont",
  description,
  publisher: {
    "@id": `${SITE_URL}/#person`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="bg-bg font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
