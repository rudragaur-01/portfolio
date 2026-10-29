import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";
import { SITE_URL } from "@/constants/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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

// schema.org Person data for search engine rich results.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rudra Gaur",
  url: SITE_URL,
  image: `${SITE_URL}/profile.png`,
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
  sameAs: [
    "https://github.com/rudragaur-01",
    "https://www.linkedin.com/in/rudra-gaur-5a8b40409/",
  ],
};

// Applies the saved theme before paint (dark by default) to avoid a flash.
const themeScript = `(function(){try{if(localStorage.getItem("theme")==="light"){document.documentElement.classList.remove("dark")}}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <header className="sticky top-0 z-20 border-b border-border/60 bg-background/70 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
            <a
              href="#"
              className="font-mono text-sm font-medium tracking-tight"
            >
              rudra.gaur
            </a>
            <ThemeToggle />
          </div>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}
