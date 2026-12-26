import type { Post } from "./content";

export const birthdayPost: Post = {
  slug: "happy-birthday-bhaiya-mobile-world-faridabad",
  kicker: "Store Update",
  date: "27 दिसंबर 2026",
  dateISO: "2026-12-27",
  publishAt: "2026-12-27T04:09:00+05:30",
  aiAssisted: true,
  title: "Happy Birthday, भैया! पूरी Mobile World Team की ओर से",
  excerpt: "हम सब आपको रोज़ ‘भैया’ कहकर बुलाते हैं। आपके जन्मदिन पर Jawahar Colony, Faridabad की पूरी Mobile World Team ने आपके लिए ये चिट्ठी लिखी है।",
  topics: ["Happy Birthday भैया", "Mobile World Team", "Jawahar Colony, Faridabad"],
  image: "/images/mobile-world-bhaiya-birthday-portrait.webp",
  imageW: 1122,
  imageH: 1402,
  alt: "भैया का Watercolour Portrait, फूलों और हमारे Mobile World showroom की झलक के साथ",
  body: `
<p><strong>प्यारे भैया,</strong></p>
<p>Mobile World की पूरी Team की तरफ़ से आपको जन्मदिन की हार्दिक शुभकामनाएँ।</p>
<p>हम सब आपको रोज़ ‘भैया’ कहकर बुलाते हैं। आज आपके Birthday पर हम आपको ये भी बताना चाहते हैं कि इस एक शब्द में हम सबका कितना प्यार और सम्मान है।</p>
<p>हम सबकी ज़िम्मेदारियाँ अलग हैं। किसी के दिन का बड़ा हिस्सा counter पर बीतता है, तो किसी का customers के सवाल सुलझाने में। कभी कोई बात समझनी हो या मन में कोई नया idea आए, तो कितनी आसानी से कह देते हैं, <strong>“चलो, भैया से बात करते हैं।”</strong></p>
<p>आपसे इतनी सहजता से अपनी बात कह पाना हमारे लिए बहुत मायने रखता है। हमारी बात सुनने, हम पर भरोसा करने और हमें आगे बढ़ने का हौसला देने के लिए दिल से शुक्रिया।</p>
<h2 id="team-wishes">हमारी पूरी Team की एक दुआ</h2>
<p>ईश्वर आपको हमेशा स्वस्थ और ख़ुश रखें। आपको मन का सुकून और अपनों का साथ मिले। आपके दिल के सबसे क़रीब जो सपने हैं, वो पूरे हों और उनकी ख़ुशी हम सब आपके साथ मनाएँ।</p>
<p>आपका प्यार, मार्गदर्शन और आशीर्वाद हम सभी पर हमेशा बना रहे।</p>
<p>ढेर सारे प्यार और सम्मान के साथ,<br /><a href="/team">आपकी पूरी Mobile World Team</a><br />Jawahar Colony, Faridabad</p>`,
};

export const birthdayPath = "/posts/" + birthdayPost.slug;
export const birthdayStory = "/images/mobile-world-bhaiya-birthday-story.webp";
export const birthdayEnds = Date.parse("2026-12-28T00:00:00+05:30");

export function showBirthdayGreeting(now: number) {
  return now >= Date.parse(birthdayPost.publishAt!) && now < birthdayEnds;
}
