import Image from 'next/image';
import Link from 'next/link';
import { shop } from '@/data/shop';
import { IconArrow, IconWhatsApp } from './Icons';

// A greeting, independent of sale eligibility and owner-managed campaigns.
// Use IST for both boundaries. Home already revalidates once per minute.
export function showNewYear(now: number = Date.now()) {
  return now >= Date.parse('2026-12-25T00:00:00+05:30') && now < Date.parse('2027-01-08T00:00:00+05:30');
}

export function NewYear() {
  const enquiry = shop.phone.whatsapp + '?text=' + encodeURIComponent(
    'नमस्ते Mobile World! शादी या नए साल के लिए तोहफ़ा चुनने में मदद चाहिए। कौन से फ़ोन और होम अप्लायंसेज़ देख सकता हूँ?'
  );
  return <section className="wrap occasion" id="season-2027" aria-labelledby="greeting-title" data-motion="off">
    <div className="occasion__canvas">
      <div className="occasion__image">
        <Image src="/wedding-season/celebrate-2027.webp" fill fetchPriority="high" loading="eager"
          sizes="(max-width: 640px) 150vw, (max-width: 1440px) 100vw, 1384px"
          alt="आतिशबाज़ी के बीच फ़ोन पर अपनी तस्वीर देखते नवविवाहित दूल्हा-दुल्हन" />
      </div>
      <div className="occasion__copy">
        <div className="occasion__kicker" lang="en">
          <svg width="26" height="22" viewBox="0 0 26 22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <circle cx="9" cy="13" r="7"/><circle cx="17" cy="13" r="7"/><path d="m9 6-3-3 1.6-2h2.8L12 3Z"/>
          </svg>
          Wedding Season
        </div>
        <h2 id="greeting-title" lang="en">Happy New Year <span>2027</span></h2>
        <p>शादी का तोहफ़ा हो या नए घर की तैयारी, अपनी पसंद के फ़ोन और होम अप्लायंसेज़ चुनिए।</p>
        <div className="occasion__links">
          <Link href="/products">Products देखें <IconArrow /></Link>
          <a href={enquiry} target="_blank" rel="noopener noreferrer"><IconWhatsApp /> गिफ़्ट पूछें</a>
        </div>
      </div>
    </div>
  </section>;
}
