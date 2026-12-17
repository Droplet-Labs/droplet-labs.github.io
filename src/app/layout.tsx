/* eslint-disable @next/next/no-sync-scripts -- the kit sets its ground tokens before the first paint with one plain script */
import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/analytics";
import { KitScripts } from "@/components/kit-scripts";
import {
  AREA_SERVED,
  CONTACT_EMAIL,
  FOUNDER_PROFILES,
  SITE_URL,
  faq,
  socialLinks,
} from "@/lib/constants";

// The taste-skill kit, served as plain files from public/assets. The order
// matters (system, cards, motion, backgrounds, layout, icons, fragments).
const KIT_CSS = [
  "system.css",
  "ui/cards.css",
  "motion/motion.css",
  "backgrounds/backgrounds.css",
  "layout/layout.css",
  "icons/icon.css",
  "ui/base.css",
  "ui/code/fragment.css",
  "ui/window/fragment.css",
  "ui/stat/fragment.css",
  "ui/notify/fragment.css",
  "ui/calendar/fragment.css",
  "ui/checklist/fragment.css",
  "diagrams/diagram.css",
];
const KIT_JS = [
  "system.js",
  "motion/motion.js",
  "layout/layout.js",
  "diagrams/mount.js",
];
const MOMENTS = ["moments.js", "lib.js", "liquid-type/moment.js", "marquee-row/moment.js"];
const FONTS =
  "https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400..700&family=Funnel+Sans:wght@400..600&family=DM+Mono:wght@400;500&display=swap";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3fafb",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dropletlabs.co"),
  title: "Droplet Labs: one AI platform for your product, built in your cloud",
  description:
    "We build the AI platform your agents run on: one endpoint for every agent, cost per customer, safe model changes and evaluation. Built in your cloud, then handed to your team to run.",
  openGraph: {
    title: "Droplet Labs: one AI platform for your product, built in your cloud",
    description:
      "We build the AI platform your agents run on: one endpoint for every agent, cost per customer, safe model changes and evaluation. Built in your cloud, then handed to your team to run.",
    url: "https://dropletlabs.co",
    siteName: "Droplet Labs",
    images: [
      {
        url: "/share.jpg",
        width: 1440,
        height: 900,
        alt: "Droplet Labs. The agent is the easy part. A request and its response from the platform, with a usage record.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Droplet Labs: one AI platform for your product, built in your cloud",
    description:
      "We build the AI platform your agents run on: one endpoint for every agent, cost per customer, safe model changes and evaluation. Built in your cloud, then handed to your team to run.",
    images: ["/share.jpg"],
  },
  alternates: { canonical: "https://dropletlabs.co" },
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  other: { "site-kind": "software", "page-type": "software" },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Droplet Labs",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.jpg`,
  image: `${SITE_URL}/share.jpg`,
  email: CONTACT_EMAIL,
  description:
    "We build the AI platform your agents run on: one endpoint for every agent, cost per customer, safe model changes and evaluation. Built in your cloud, then handed to your team to run.",
  serviceType: ["AI Platform Engineering", "AI Infrastructure", "MLOps"],
  knowsAbout: [
    "AI platform engineering",
    "AI agent infrastructure",
    "AI cost attribution",
    "LLM evaluation",
    "Model versioning and rollout",
    "Self-hosted model serving",
    "Kubernetes",
  ],
  sameAs: [...socialLinks.map((link) => link.href), ...FOUNDER_PROFILES],
  ...(AREA_SERVED && { areaServed: AREA_SERVED }),
};

// Built from the same items as the visible FAQ so the two can't drift.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-ground="sky"
      data-buttons="tonal"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={FONTS} rel="stylesheet" />
        {KIT_CSS.map((file) => (
          <link key={file} rel="stylesheet" href={`/assets/${file}`} />
        ))}
        <link rel="stylesheet" href="/page.css" />
        {/* The hero's entrance and the moments' guards, set before the first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
          }}
        />
        <script src="/assets/backgrounds/backgrounds.js" />
        {MOMENTS.map((file) => (
          <link key={file} rel="modulepreload" href={`/assets/moments/${file}`} />
        ))}
        {[organizationJsonLd, faqJsonLd].map((data) => (
          <script
            key={data["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
          />
        ))}
      </head>
      <body>
        {children}
        <Analytics />
        <KitScripts files={KIT_JS} />
      </body>
    </html>
  );
}
