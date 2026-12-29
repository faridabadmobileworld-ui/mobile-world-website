import { shop } from "./shop";

// Dated Google Business Profile snapshot. Keep public review excerpts verbatim.
export const googleRating = {
  average: 4.9, count: 3633, asOf: "29 दिसंबर 2026", url: shop.social.googleMaps,
} as const;

export const reviewPicks = [
  { name: "Manisha Thakur", stars: 5, comment: "I like that place because a very good service", url: "https://www.google.com/maps/reviews/data=!4m5!14m4!1m3!1m2!1s102465893431041207626!2s0x390cdd4f22d6a6c3:0x51c5bcead371d447" },
  { name: "Lavkesh Singh", stars: 5, comment: "I purchased poco c71 with good deal", url: googleRating.url },
  { name: "Karan Khatri", stars: 5, comment: "Nice deal 🤝🤝😁😁I am fully happy", url: googleRating.url },
  { name: "Satinder Bharti", stars: 5, comment: "Best place to buy phone with best deals go and meet karan bhai", url: googleRating.url },
  { name: "umesh rajput", stars: 5, comment: "Nice deal with mobile world staff", url: googleRating.url },
  { name: "Ravi Kumar", stars: 5, comment: "I am satisfied all staff behaviour and brand quilety verry good price range.", url: "https://www.google.com/maps/reviews/data=!4m5!14m4!1m3!1m2!1s111481051179930609540!2s0x390cdd4f22d6a6c3:0x51c5bcead371d447" },
] as const;
