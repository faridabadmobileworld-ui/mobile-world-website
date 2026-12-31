import { newYear2027Post } from "@/data/newYear2027Post";
import { NewYearSpotlight } from "@/components/NewYearLetter";
import { YearTurnRefresh } from "@/components/YearTurnRefresh";
import { StoreTools } from '@/components/StoreTools';
import { withSocialMetadata } from "@/lib/page-metadata";
import { BirthdayFeature } from "@/components/Birthday";
import { DecemberClosure } from "@/components/DecemberClosure";
import { MotionHeading } from "@/components/MotionHeading";
import { publicCampaigns } from "@/lib/campaigns/store";
import { campaignIsLive } from "@/lib/campaigns/core";
import Link from "next/link";
import Image from "next/image";
import { officialRapUrl, rapCover } from "@/data/content";
import { localBusinessSchema, jsonLdScript } from "@/data/schema";
import { NewYear, showNewYear } from "@/components/NewYear";
import { FeaturedRedmi } from "@/components/FeaturedRedmi";
import { HomeProductVideo } from "@/components/HomeProductVideo";
import { Journey } from "@/components/Journey";
import { ReviewSlides } from "@/components/ReviewSlides";
import { ShoppingCategories } from "@/components/ShoppingCategories";
import { HomeBody } from "@/components/HomeBody";
import { LatestPost } from "@/components/LatestPost";
import { IphoneOffer } from "@/components/IphoneOffer";
import { CurrentOffers } from "./CurrentOffers";

// The alternate /showcase route shares the main catalogue and service sections.

const homeTitle = 'MOBILE WORLD Faridabad | मोबाइल और इलेक्ट्रॉनिक्स, जवाहर कॉलोनी';
export const metadata = {
  ...withSocialMetadata({
    title: homeTitle,
    description: 'Gurudwara Rd, Jawahar Colony, Faridabad में Phones, Laptops और Home Appliances देखिए। पसंद का model, stock, EMI और exchange के बारे में हमसे पूछिए।',
    alternates: { canonical: '/' },
  }),
  title: { absolute: homeTitle },
};

// A stale home page would show the previous day's closure at the year change.
export const dynamic = "force-dynamic";
export default async function Home() {
  const campaigns = await publicCampaigns();
  const now = new Date().getTime();
  const festive = showNewYear(now);
  const turn = Date.parse(newYear2027Post.publishAt!);
  const greeting = festive && now >= turn;
  const live = (id: keyof typeof campaigns.items) => campaignIsLive(campaigns.items[id]);
  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(localBusinessSchema()) }} />

      {festive && now < turn && <YearTurnRefresh at={turn} servedAt={now} />}
      <DecemberClosure now={now} />
      {greeting && <NewYearSpotlight />}
      <BirthdayFeature placement="home" />
      <CurrentOffers settings={campaigns} />
      <div className="wrap shopping-home mw-departments">
        <ShoppingCategories />
        <StoreTools camera={live("vivo-v80-fe")} festive={festive} />
      </div>
      <IphoneOffer placement="home" />
      {festive && !greeting && <NewYear />}
      <div className="wrap shopping-home">
        <HomeBody current="/" section="discovery" />
        <ReviewSlides />
        <LatestPost skipSlug={greeting ? newYear2027Post.slug : undefined} />
        <HomeBody current="/" section="details" />
      </div>
      <FeaturedRedmi belowGreeting />
      <HomeProductVideo />
      <Journey />
      <div className="wrap shopping-home">
        <section id="mobile-world-rap" className="mw-rap-highlight" aria-labelledby="mw-rap-title">
          <div className="mw-rap-heading">
            <p className="mw-rap-kicker">MOBILE WORLD ORIGINAL · OFFICIAL RAP</p>
            <MotionHeading as="h2" id="mw-rap-title">अपनी कहानी। अपना Rap।</MotionHeading>
            <p>1973 में एक छोटी सी किराना दुकान से हमारे परिवार का business शुरू हुआ। आज के showroom तक के सफ़र में आप भी हमारे साथ रहे। ये Rap आप सबके नाम है।</p>
            <Link className="mw-rap-story" href="/posts/mobile-world-faridabad-official-rap-song">इस Rap के पीछे की कहानी पढ़िए →</Link>
          </div>
          <a className="mw-rap-cover" href={officialRapUrl} target="_blank" rel="noopener noreferrer">
            <Image src={rapCover}
              alt="Mobile World के Official Rap का YouTube Thumbnail" width={1280} height={720}
              sizes="(max-width:760px) 95vw, (max-width:1280px) 48vw, 610px" />
            <span>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 3.5v13l11-6.5z" />
              </svg>
              YouTube पर Rap सुनिए ↗
            </span>
          </a>
        </section>
      </div>
    </>
  );
}
