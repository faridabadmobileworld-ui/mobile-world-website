import { shop, readReviewsUrl } from "./shop";

// Dated public Google Maps snapshot. Keep published excerpts verbatim.
export const googleRating = {
  average: 4.9, count: 3689, checkedAt: "2027-01-02T16:33:14+05:30", url: readReviewsUrl,
} as const;

// Show the time the listing was checked, independent of build time or the visitor's timezone.
const checked = new Date(googleRating.checkedAt);
const dateIST = checked.toLocaleDateString("hi-IN", {
  timeZone: "Asia/Kolkata", day: "numeric", month: "long", year: "numeric",
});
const timeIST = checked.toLocaleTimeString("en-IN", {
  timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true,
}).toUpperCase();
export const ratingCheckedLabel = `${dateIST} · ${timeIST} IST`;

// IDs are public links. Keep them stable when changing display names or order.
export const reviewPicks = [
  { id: "manisha-thakur", name: "Manisha Thakur", stars: 5, comment: "I like that place because a very good service", url: "https://www.google.com/maps/reviews/data=!4m5!14m4!1m3!1m2!1s102465893431041207626!2s0x390cdd4f22d6a6c3:0x51c5bcead371d447" },
  { id: "lavkesh-singh", name: "Lavkesh Singh", stars: 5, comment: "I purchased poco c71 with good deal", url: "https://maps.app.goo.gl/JTZUTcj5yfmZaSji8" },
  { id: "karan-khatri", name: "Karan Khatri", stars: 5, comment: "Nice deal 🤝🤝😁😁I am fully happy", url: "https://maps.app.goo.gl/HrnighyVquEaCsrU7" },
  { id: "satinder-bharti", name: "Satinder Bharti", stars: 5, comment: "Best place to buy phone with best deals go and meet karan bhai", url: "https://maps.app.goo.gl/nEVWg1x4xUzSQcpx5" },
  { id: "umesh-rajput", name: "umesh rajput", stars: 5, comment: "Nice deal with mobile world staff", url: "https://maps.app.goo.gl/XXRYwGpV4bkALSadA" },
  { id: "ravi-kumar", name: "Ravi Kumar", stars: 5, comment: "I am satisfied all staff behaviour and brand quilety verry good price range. Love y buy from u guys", url: "https://www.google.com/maps/reviews/data=!4m5!14m4!1m3!1m2!1s111481051179930609540!2s0x390cdd4f22d6a6c3:0x51c5bcead371d447" },
] as const;

export type ReviewPick = (typeof reviewPicks)[number];

// Fragments scroll the browser but are not sent to link preview crawlers.
export function reviewSharePath(review?: ReviewPick) {
  return review ? "/reviews?review=" + review.id : "/reviews?share=ratings";
}

export function reviewShare(review?: ReviewPick) {
  const title = `${shop.name}, ${shop.address.city} · Google Reviews`;
  const url = `${shop.siteUrl}${reviewSharePath(review)}${review ? "#" + review.id : ""}`;
  const text = review
    ? `${title}\n${review.name} · ${review.stars}/5 ★\n“${review.comment}”`
    : `${title}\nग्राहकों के अनुभव पढ़िए और दुकान की Rating देखिए।`;
  const whatsapp = "https://api.whatsapp.com/send?text=" + encodeURIComponent(text + "\n" + url);
  return { title, url, text, whatsapp };
}
