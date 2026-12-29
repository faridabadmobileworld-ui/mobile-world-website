import { shop } from "@/data/shop";
import { IconYouTube, IconInstagram, IconFacebook, IconWhatsApp } from "./Icons";

const channels = [
  { name: "Instagram", href: shop.social.instagram, Icon: IconInstagram },
  { name: "YouTube", href: shop.social.youtube, Icon: IconYouTube },
  { name: "Facebook", href: shop.social.facebook, Icon: IconFacebook },
  { name: "WhatsApp Channel", href: shop.social.whatsappChannel, Icon: IconWhatsApp },
];

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "mw-social" : "mw-networks"} role="group" aria-label="Social Media">
      {channels.map(({ href, name, Icon }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer"
          aria-label={`Mobile World · ${name}`} title={name}><Icon /></a>
      ))}
    </div>
  );
}
