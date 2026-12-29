import { MoreLinks } from "@/components/MoreLinks";
import { ReviewSlides } from "@/components/ReviewSlides";
import { shop } from "@/data/shop";
import { withSocialMetadata } from "@/lib/page-metadata";

export const metadata = withSocialMetadata({
  title: `Google Reviews और Ratings · ${shop.address.city}`,
  description: `${shop.address.locality}, ${shop.address.city} में ${shop.name} से ख़रीदारी का अनुभव कैसा रहा? ग्राहकों के चुने हुए Google Reviews पढ़िए और दुकान की Rating देखिए।`,
  alternates: { canonical: "/reviews" },
});

export default function ReviewsPage() {
  return (
    <div className="wrap">
      <ReviewSlides page />
      <MoreLinks current="/reviews" />
    </div>
  );
}
