import { CompareLink } from '@/components/commerce/CompareLink';
import { withSocialMetadata } from "@/lib/page-metadata";
import { BirthdayFeature } from "@/components/Birthday";
import { MotionHeading } from "@/components/MotionHeading";
import { publicCampaigns } from "@/lib/campaigns/store";
import { campaignIsLive } from "@/lib/campaigns/core";
import Link from "next/link";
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

const homeTitle = 'Mobile World Faridabad | मोबाइल और इलेक्ट्रॉनिक्स, जवाहर कॉलोनी';
export const metadata = {
  ...withSocialMetadata({
    title: homeTitle,
    description: 'गुरुद्वारा रोड, जवाहर कॉलोनी, NIT फ़रीदाबाद में Phones, Laptops और Home Appliances देखिए। पसंद का model, stock, EMI और exchange के बारे में हमसे पूछिए।',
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
            <p>1973 में परिवार ने एक छोटी सी किराना दुकान से शुरुआत की थी। उस दिन से आज की Mobile World तक का सफ़र सुनिए हमारे Rap में।</p>
            <span className="mw-rap-hint">पूरा गाना इसी player में सुनिए और देखिए।</span>
            <Link className="mw-rap-story" href="/posts/mobile-world-faridabad-official-rap-song">इस Rap के पीछे की कहानी पढ़िए →</Link>
          </div>
          <div className="mw-rap-embed">
            <iframe
              src="https://www.youtube-nocookie.com/embed/OhNIewPYwuY?rel=0&playsinline=1"
              title="Mobile World Faridabad Rap Song | 1973 से आज तक भरोसे का सफ़र"
              width={1280}
              height={720}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </section>
        <FestivalHighlights settings={campaigns} />
        <LatestPost />
        <HomeBody current="/" section="details" />
      </div>
    </>
  );
}
