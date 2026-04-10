export const dynamic = "force-dynamic";
import FadeInUp from "@/components/application/Animation/FadeInUp";
import {
  Ads,
  Categories,
  Features,
  Hero,
  Shop,
  Testimonials,
  Trend,
} from "./_components";
import { actionGetTestimonilasReviews } from "@/server/reviews/get";

export default async function Home() {
  const reviews = await actionGetTestimonilasReviews();

  return (
    <div>
      <FadeInUp>
        <Hero />
      </FadeInUp>
      <FadeInUp>
        <Features />
      </FadeInUp>
      <FadeInUp>
        <Categories />
      </FadeInUp>
      <FadeInUp>
        <Trend />
      </FadeInUp>

      <FadeInUp>
        <Ads />
      </FadeInUp>

      <FadeInUp>
        <Shop />
      </FadeInUp>

      <FadeInUp>
        <Testimonials reviews={reviews.data} />
      </FadeInUp>
    </div>
  );
}
