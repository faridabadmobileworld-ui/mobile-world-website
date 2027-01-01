import "server-only";
import { geyserCapacityPost } from "./geyserCapacityPost";
import { ipadPencilPost } from "./ipadPencilPost";
import { newYear2027Post } from "./newYear2027Post";
import { livePosts, type Post } from "./content";
import { iphone17HotlinePost, archivedHotlinePost } from "./iphone17HotlinePost";
import { offerPhase } from "./iphoneOffer";
import { redmiAuraPost } from "./redmiAuraPost";
import { reno17Post } from "./reno17Post";
import { xiaomi18Post } from "./xiaomi18Post";

import { ramExplainerPost } from "./ramExplainerPost";
import { usbTransferPost } from "./usbTransferPost";
import { washerDryerPost } from "./washerDryerPost";
import { earbudsCallPost } from "./earbudsCallPost";
import { electronicsPricesPost } from "./electronicsPricesPost";
import { storageExplainerPost } from "./storageExplainerPost";

// Keep unreleased copy out of client imports of content.ts. Use the same
// clock for the article, metadata, hub, related links, search and sitemap.
const scheduled: Post[] = [redmiAuraPost, reno17Post, xiaomi18Post, ramExplainerPost, storageExplainerPost, electronicsPricesPost, earbudsCallPost, washerDryerPost, usbTransferPost, newYear2027Post, ipadPencilPost, geyserCapacityPost];

export function publishedPosts(now = new Date()): Post[] {
  const due = scheduled.filter(p => p.publishAt && Date.parse(p.publishAt) <= now.getTime());
  const phase = offerPhase(now.getTime());
  if (phase === 'active') due.push(iphone17HotlinePost);
  if (phase === 'ended') due.push(archivedHotlinePost);
  const when = (p: Post) => Date.parse(p.publishAt ?? p.dateISO + "T00:00:00+05:30");
  return [...due, ...livePosts(now)].sort((a, b) => when(b) - when(a));
}
