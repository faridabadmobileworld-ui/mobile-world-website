import type { Metadata, Viewport } from "next";
import { shop } from "@/data/shop";
import { SiteHeader } from "@/components/SiteHeader";
import { publishedPosts } from "@/data/editorial";
import { publicPhoneGuides } from "@/lib/catalog/guides";
import { phoneSearchRows } from "@/lib/catalog/public-search";
import { buildSearchIndex } from "@/data/search";
import { SiteFooter, MobileBar } from "@/components/SiteFooter";
import { ArtSprite } from "@/components/ArtSprite";
import { FestivalFrame } from "./FestivalFrame";
import { WebsiteAnalytics } from "@/components/WebsiteAnalytics";
import { SiteMotion } from "@/components/SiteMotion";
import { CompareHost } from "@/components/commerce/CompareLink";
import "./globals.css";
import "./storefront.css";
import "./campaigns.css";
import "./festival.css";
import "./motion.css";
import "./shopping.css";
import "./store-experience.css";
import "./iphone-offer.css";
import "./compare/compare.css";
import "@/components/new-year.css";
import "./premium.css";
import "./premium-commerce.css";
import "./premium-stories.css";
import "./studio.css";
import "./showroom.css";
import { Cormorant_Garamond, DM_Sans, Noto_Sans_Devanagari } from "next/font/google";

// Retain the existing font token so every shared and route-specific style updates together.
const inter = DM_Sans({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const weddingDisplay = Cormorant_Garamond({ subsets: ["latin"], weight: "600", style: "italic", variable: "--font-wedding", display: "swap", preload: false });
const hindi = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-hindi", display: "swap" });

/**
 * पूरी site की default metadata।
 * हर page अपना title और description इसके ऊपर override करेगा।
 *
 * Icons यहाँ नहीं लिखे — `app/icon.png` और `app/apple-icon.png` रखी हैं,
 * Next.js उन्हीं से <link> tags बना देता है।
 */
export const metadata: Metadata = {
  metadataBase: new URL(shop.siteUrl),
  title: {
    default: `${shop.name}, ${shop.address.city} — ${shop.tagline}`,
    template: `%s | ${shop.name}`,
  },
  // Google 155–160 अक्षर के बाद काट देता है, इसलिए हर description उतनी ही रखिए।
  description:
    `Mobile, Laptop, TV, AC, Fridge, Washing Machine और घर का बाक़ी सामान — ` +
    `${shop.name}, ${shop.address.road}, ${shop.address.locality}, ${shop.address.city}।`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: shop.name,
    locale: "hi_IN",
    url: "/",
    title: `${shop.name}, ${shop.address.city} — ${shop.tagline}`,
    description: `हर बड़ा brand, एक ही counter। ${shop.address.road}, ${shop.address.locality}।`,
    images: [{
      url: "/og-image.jpg", width: 1200, height: 630,
      alt: `${shop.name} — ${shop.address.locality}, ${shop.address.city}`,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${shop.name}, ${shop.address.city} — ${shop.tagline}`,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Phone की home screen पर लगने के लिए — पूरा ब्योरा `app/manifest.ts` में।
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: shop.name,
    // iPhone पर ऊपर की पट्टी सफ़ेद रहे, जैसे header है।
    statusBarStyle: "default",
  },
};

/** Mobile-first site है — zoom बंद नहीं करना, accessibility के लिए ज़रूरी। */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101925",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hi" data-scroll-behavior="smooth" className={`${inter.variable} ${hindi.variable} ${weddingDisplay.variable}`}>
      <body className="festival-site wedding-season mw-premium mw-studio mw-world">
        <a className="skip" href="#main">सीधे content पर जाइए</a>
        {/*
          पीछे वाली परत — पूरी site के नीचे टिकी रहती है और धीरे-धीरे हिलती है।
          ऊपर का सारा content इसके ऊपर अपने-अपने डिब्बों में चलता है।
          (Owner, 2 Sep 2026: "2 layers ho — ek background wali, ek scrolling wali")
        */}


        {/* ऊपर पतली सी पट्टी — page कितना पढ़ लिया, वो दिखाती है। */}


        <ArtSprite />
        <FestivalFrame />
        <SiteHeader searchIndex={buildSearchIndex(publishedPosts(), phoneSearchRows(publicPhoneGuides()))} />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileBar />
        <CompareHost />
        <SiteMotion />
        <WebsiteAnalytics />
      </body>
    </html>
  );
}
