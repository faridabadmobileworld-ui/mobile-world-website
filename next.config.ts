import type { NextConfig } from "next";
import { readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * `EXPORT_PREVIEW=1 npm run build` चलाने पर पूरी site `out/` में static
 * HTML बन जाती है — बिना server के देखने के लिए।
 *
 * असली Vercel वाली build में यह flag नहीं होता, इसलिए वहाँ next/image
 * का optimisation चालू रहता है।
 */
const preview = process.env.EXPORT_PREVIEW === "1";
// Only completed, checked-in images enter the catalogue. Each image upload
// triggers a deployment and switches its own model without waiting for a batch.
const studioImageIds = readdirSync(join(process.cwd(), "public/images"))
  .filter((file) => /^mw-studio-[a-z0-9-]+\.webp$/.test(file))
  .map((file) => file.slice("mw-studio-".length, -".webp".length))
  .sort();
const productImageIds = readdirSync(join(process.cwd(), "public/images"))
  .filter((file) => /^mw-product-[a-z0-9-]+\.webp$/.test(file))
  .map((file) => file.slice("mw-product-".length, -".webp".length))
  .sort();

const nextConfig: NextConfig = {
  // Use the installed TS 5 compiler API. The CLI can return an empty --showConfig pipe.
  experimental: { useTypeScriptCli: false, serverActions: { bodySizeLimit: '5mb' } },
  // Opt out of the large on-disk webpack cache on small QA workers only.
  ...(process.env.MW_LOW_DISK === '1' ? {
    webpack(config: { cache?: boolean }) {
      config.cache = false;
      return config;
    },
  } : {}),
  env: {
    NEXT_PUBLIC_STUDIO_IMAGE_IDS: JSON.stringify(studioImageIds),
    NEXT_PUBLIC_PRODUCT_IMAGE_IDS: JSON.stringify(productImageIds),
  },
  /**
   * Instagram की तस्वीरें उनके अपने server (CDN) से आती हैं। हम उन्हें
   * `unoptimized` रखते हैं — Instagram हर घंटे नया पता देता है, इसलिए उन्हें
   * दोबारा बनवाने का कोई फ़ायदा नहीं। यह list सिर्फ़ इसलिए है कि Next.js
   * इन पतों को पहचान ले।
   */
  images: preview ? { unoptimized: true } : {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**", search: "" },
      { protocol: "https", hostname: "**.cdninstagram.com" },
      { protocol: "https", hostname: "**.fbcdn.net" },
    ],
  },
  /**
   * `/showcase` अब एक असली Next.js route है (`app/showcase/page.tsx`) —
   * वही home page, बस ऊपर scroll वाला video hero और पूरे page पर 3D चाल।
   * पहले वो `public/showcase/index.html` की सादी HTML file थी और यहाँ एक
   * rewrite से चलती थी; अब उसकी ज़रूरत नहीं। Video और तस्वीरें अब भी
   * `public/showcase/assets/` में ही हैं, इसलिए उनके पते नहीं बदले।
   */
  ...(preview
    ? { output: "export" as const, trailingSlash: true }
    : {
        // Keep old bookmarks useful after retiring the music feature and its thumbnail.
        async redirects() {
          const cover = "/images/mobile-world-storefront-on-gurudwara-road-ja-a182b026.webp";
          return [
            { source: "/posts/mobile-world-faridabad-official-rap-song", destination: "/about", permanent: true },
            { source: "/images/mobile-world-rap-OhNIewPYwuY.jpg", destination: cover, permanent: true },
            {
              source: "/_next/image",
              has: [{ type: "query" as const, key: "url", value: "/images/mobile-world-rap-OhNIewPYwuY[.]jpg" }],
              destination: cover,
              permanent: true,
            },
          ];
        },
      }),
};

export default nextConfig;
