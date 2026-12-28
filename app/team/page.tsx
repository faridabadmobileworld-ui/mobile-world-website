import { BirthdayFeature } from "@/components/Birthday";
import Image from "next/image";
import Link from "next/link";
import { IconArrow, IconPin } from "@/components/Icons";
import { teamMembers } from "@/data/team";
import styles from "./team.module.css";
import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { shop } from "@/data/shop";
import { Banner } from "@/components/Banner";
import { TableOfContents, type TocItem } from "@/components/TableOfContents";
import { PageFoot, Byline } from "@/components/PageFoot";
import { FollowUs } from "@/components/FollowUs";
import { MoreLinks } from "@/components/MoreLinks";

export const metadata: Metadata = withSocialMetadata({
  title: "हमारी Team",
  description:
    `${shop.address.locality}, ${shop.address.city} में ${shop.name} की team से मिलिए। जानिए कैसे हमारे Floor Manager Mr. Satish Nagar showroom में सभी counters के बीच तालमेल रखते हैं।`,
  alternates: { canonical: "/team" },
});

const toc: TocItem[] = [
  ...teamMembers.map(({ id, name }) => ({ id, label: name })),
  { id: "samarpan", label: "हमारी Team" },
  { id: "leadership", label: `${shop.owner} जी` },
  { id: "values", label: "हमारे उसूल" },
];

export default function Team() {
  return (
    <div className={`wrap ${styles.team}`}>
      <section className="sec">
        <MotionHeading as="h1" style={{ fontSize: "clamp(1.4rem,4vw,2rem)", fontWeight: 800,
                     letterSpacing: "-.03em", margin: "0 0 10px" }}>
          हमारी Team से मिलिए
        </MotionHeading>
        <TableOfContents items={toc} />

        <div className={styles.directory}>
          {teamMembers.map(({ id, name, role, portrait, bio }) => (
            <article key={id} id={id} className={styles.profile} aria-labelledby={`${id}-name`}>
              <Image className={styles.portrait} src={portrait} width={640} height={640} unoptimized
                alt={`${shop.name} के ${role} ${name} की तस्वीर`} />
              <div className={styles.details}>
                <div className={styles.role} lang="en">{role}</div>
                <h2 id={`${id}-name`}>{name}</h2>
                {bio.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                <Link href="/visit#pata" className={styles.location}>
                  <IconPin /> {shop.address.locality}, {shop.address.city} <IconArrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec">
        <Banner src="/images/mobile-world-team-people-behind-our-promise-v2-5f1d17e7.webp"
          alt={`${shop.name} की team — ${shop.address.road}, ${shop.address.locality}, ${shop.address.city} के showroom counter पर`} />
      </section>

      <section className="sec">
        <div className="prose">
          <MotionHeading as="h2" id="samarpan">हमारी Team का समर्पण और आपका भरोसा</MotionHeading>
          <p>
            हम दिल से अपनी entire team का शुक्रिया अदा करते हैं, जो रोज़ सुबह से
            रात तक पूरी honesty और energy के साथ customers की service में लगी रहती है।
          </p>
          <p>
            उनका यह प्यार और hard work ही है, जिसकी वजह से {shop.name} आज
            {" "}{shop.address.city} में लोगों की पहली पसंद बना हुआ है।
          </p>

          <MotionHeading as="h2" id="leadership">Leadership और Direct Oversight — Tarun Gupta जी</MotionHeading>
          <BirthdayFeature placement="team" />
          <p>
            हमारे business की सबसे बड़ी ताक़त इसकी transparency और personal
            connection है।
          </p>
          <p>
            प्रोपराइटर <strong>{shop.owner} जी</strong> की direct guidance में हमारी
            पूरी team काम करती है। आपको किसी unknown call centre के चक्कर में नहीं
            पड़ना पड़ता।
          </p>
          <p>
            हर सवाल और हर support का जवाब आपको सीधे हमारे counter पर मिलता है।
          </p>

          <MotionHeading as="h2" id="values">हमारी Team के Core Values</MotionHeading>
          <ul>
            <li>
              <strong>Genuine Guidance:</strong> हमारी team कभी भी आपको extra sales
              के लिए ग़लत product recommend नहीं करती। आपकी असल ज़रूरत ही हमारी
              priority होती है।
            </li>
            <li>
              <strong>Warm और Friendly Approach:</strong> दुकान पर आने वाले हर
              customer को एक family member जैसा respect और comfort मिलता है।
            </li>
            <li>
              <strong>Complete After-Sale Support:</strong> सामान ख़रीदने के बाद data
              transfer, settings या चाहे किसी भी तरीक़े की support की ज़रूरत हो,
              हमारी team हमेशा ready रहती है।
            </li>
          </ul>

          <p style={{ marginTop: 18 }}>
            आइए, {shop.address.road} पर हमारी दुकान के counter पर मिलिए। हमारी पूरी
            team आपका हमेशा दिल से स्वागत करती है!
          </p>
        </div>
      </section>

      <Byline />

      <MoreLinks current="/team" />
      <PageFoot />
      <FollowUs />
    </div>
  );
}
