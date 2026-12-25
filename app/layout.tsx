import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { GITHUB, LINKEDIN, SITE_URL } from "@/constants/site";
import Header from "@/components/Header";
import "./globals.css";

const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
});

const OG_TITLE = "Rudra Gaur | Full Stack Developer";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rudra Gaur | Full Stack Developer – React, Next.js, Node.js",
    template: "%s | Rudra Gaur",
  },
  description:
    "Rudra Gaur is a Full Stack Developer in Noida, India building production-ready web apps with React, Next.js, Node.js, MongoDB and PostgreSQL. Open to new opportunities.",
  keywords: [
    "Rudra Gaur",
    "Full Stack Developer",
    "Full Stack Developer Noida",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MERN Stack Developer",
    "MongoDB",
    "PostgreSQL",
    "REST API Developer",
    "Web Developer India",
    "Freelance Web Developer",
  ],
  authors: [{ name: "Rudra Gaur", url: SITE_URL }],
  creator: "Rudra Gaur",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Rudra Gaur",
    title: OG_TITLE,
    description:
      "I build production-ready web apps end to end with React, Next.js, Node.js, MongoDB and PostgreSQL. 8+ production apps, 25+ REST APIs, 73% faster API responses.",
    locale: "en_IN",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Rudra Gaur – Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description:
      "Full Stack Developer building production-ready apps with React, Next.js, Node.js, MongoDB and PostgreSQL.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#17171c",
  colorScheme: "dark",
};

// schema.org Person data for search engine rich results.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rudra Gaur",
  url: SITE_URL,
  image: `${SITE_URL}/rudra-gaur.png`,
  jobTitle: "Full Stack Developer",
  worksFor: { "@type": "Organization", name: "Frisson Devhub" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressCountry: "IN",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Delhi Technical Campus" },
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "REST APIs",
    "OAuth",
    "Stripe",
    "Razorpay",
    "Strapi",
    "Sitecore",
  ],
  sameAs: [GITHUB, LINKEDIN],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={mona.variable}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body id="top">
        <Header />
        <main className="overflow-x-clip">{children}</main>
      </body>
    </html>
  );
}
