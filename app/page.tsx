import { CompareLink } from '@/components/commerce/CompareLink';
import { withSocialMetadata } from "@/lib/page-metadata";
import { BirthdayFeature } from "@/components/Birthday";
import { MotionHeading } from "@/components/MotionHeading";
import { publicCampaigns } from "@/lib/campaigns/store";
import { campaignIsLive } from "@/lib/campaigns/core";
import Link from "next/link";
import Image from "next/image";
import { officialRapUrl } from "@/data/content";
import { localBusinessSchema, jsonLdScript } from "@/data/schema";
import { NewYear, showNewYear } from "@/components/NewYear";
import { FeaturedRedmi } from "@/components/FeaturedRedmi";
import { ShoppingHero } from "@/components/ShoppingHero";
import { HomeProductVideo } from "@/components/HomeProductVideo";
import { ShoppingCategories } from "@/components/ShoppingCategories";
import { HomeBody } from "@/components/HomeBody";
import { LatestPost } from "@/components/LatestPost";
import { DiwaliWinners, FestivalHighlights } from "@/components/CampaignHighlights";
import { IphoneOffer } from "@/components/IphoneOffer";
import { CurrentOffers } from "./CurrentOffers";

/* Home page ka saara content ab `components/HomeBody.tsx` mein hai, taaki
   `/showcase` bhi bilkul wahi content dikha sake — do jagah likhe bina. */

const homeTitle = 'MOBILE WORLD Faridabad | मोबाइल और इलेक्ट्रॉनिक्स, जवाहर कॉलोनी';
export const metadata = {
  ...withSocialMetadata({
    title: homeTitle,
    description: 'Gurudwara Rd, Jawahar Colony, Faridabad में Phones, Laptops और Home Appliances देखिए। पसंद का model, stock, EMI और exchange के बारे में हमसे पूछिए।',
    alternates: { canonical: '/' },
  }),
  title: { absolute: homeTitle },
};

export const revalidate = 60;
export default async function Home() {
  const campaigns = await publicCampaigns();
  const festive = showNewYear();
  const live = (id: keyof typeof campaigns.items) => campaignIsLive(campaigns.items[id]);
  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(localBusinessSchema()) }} />

      <BirthdayFeature placement="home" />
      <IphoneOffer placement="home" />
      {festive && <NewYear />}
      <CurrentOffers settings={campaigns} belowGreeting={festive} />
      <ShoppingHero hiddenCampaigns={[...(!live("vivo-v80-fe") ? ["vivo-v80-fe"] : []), ...(!live("gifts") ? ["gifts"] : []), ...(festive ? ["wedding"] : [])]} />
      <div className="wrap shopping-home">
        {/* Only the confirmed announcement survives an owner settings outage here. */}
        {(live("diwali") || "settingsUnavailable" in campaigns) && <DiwaliWinners note={campaigns.items.diwali.note} />}
        <ShoppingCategories />
        <section className="mw-home-compare" aria-labelledby="home-compare">
          <div><h2 id="home-compare">कौन सा model आपके लिए सही है?</h2>
            <p>दो या तीन Phones या appliances चुनिए और उनके features साथ देखिए।</p></div>
          <CompareLink label="Compare करें" />
        </section>
        <HomeBody current="/" section="discovery" />
      </div>
      <FeaturedRedmi belowGreeting />
      <HomeProductVideo />
      <div className="wrap shopping-home">
        <section id="mobile-world-rap" className="mw-rap-highlight" aria-labelledby="mw-rap-title">
          <div className="mw-rap-heading">
            <p className="mw-rap-kicker">MOBILE WORLD ORIGINAL · OFFICIAL RAP</p>
            <MotionHeading as="h2" id="mw-rap-title">अपनी कहानी। अपना Rap।</MotionHeading>
            <p>1973 में एक छोटी सी किराना दुकान से हमारे परिवार का business शुरू हुआ। आज के showroom तक के सफ़र में आप भी हमारे साथ रहे। ये Rap आप सबके नाम है।</p>
            <Link className="mw-rap-story" href="/posts/mobile-world-faridabad-official-rap-song">इस Rap के पीछे की कहानी पढ़िए →</Link>
          </div>
          <a className="mw-rap-cover" href={officialRapUrl} target="_blank" rel="noopener noreferrer">
            <Image src="/images/mobile-world-storefront-on-gurudwara-road-ja-a182b026.webp"
              alt="Mobile World की दुकान का रोशन signboard" width={720} height={340}
              sizes="(max-width:760px) 95vw, (max-width:1280px) 48vw, 610px" />
            <span>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 3.5v13l11-6.5z" />
              </svg>
              YouTube पर Rap सुनिए ↗
            </span>
          </a>
        </section>
        <FestivalHighlights settings={campaigns} />
        <LatestPost />
        <HomeBody current="/" section="details" />
      </div>
    </>
  );
}
