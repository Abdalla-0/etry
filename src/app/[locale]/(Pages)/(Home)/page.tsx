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

export default function Home() {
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
        <Testimonials />
      </FadeInUp>
    </div>
  );
}
