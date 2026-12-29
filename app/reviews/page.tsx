import { MoreLinks } from "@/components/MoreLinks";
import { ReviewSlides } from "@/components/ReviewSlides";
import { shop } from "@/data/shop";
import { reviewPicks, reviewSharePath } from "@/data/reviewPicks";
import { withSocialMetadata } from "@/lib/page-metadata";

type Props = { searchParams: Promise<{ review?: string; share?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const params = await searchParams;
  const review = reviewPicks.find(item => item.id === params.review);
  const sharePath = review || params.share === "ratings" ? reviewSharePath(review) : "/reviews";
  return withSocialMetadata({
    title: review
      ? `${review.name} का Google Review · ${shop.name}, ${shop.address.city}`
      : `${shop.name}, ${shop.address.city} · Google Reviews और Ratings`,
    description: review
      ? `${review.stars}/5 · ${review.name} का अनुभव पढ़िए और Google पर अपना Review भी लिखिए।`
      : `${shop.address.locality} में हमारी दुकान की Rating देखिए, ग्राहकों के अनुभव पढ़िए और Google पर अपना Review लिखिए।`,
    alternates: { canonical: "/reviews" },
  }, undefined, sharePath);
}

export default function ReviewsPage() {
  return (
    <div className="wrap">
      <ReviewSlides page />
      <MoreLinks current="/reviews" />
    </div>
  );
}
