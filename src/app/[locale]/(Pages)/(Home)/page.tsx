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
import { actionGetProducts } from "@/server/produscts/get";
import { getLocale, getTranslations } from "next-intl/server";
import ContactUs from "./_components/ContactUs";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: {
      absolute: t("home.title"),
    },
    description: t("home.description"),
  };
}

export default async function Home() {
  const locale = await getLocale();

  const { products: trenProducts } = await actionGetProducts(locale, {
    limit: 4,
    category: "trending",
  });

  const { products } = await actionGetProducts(locale, { limit: 4 });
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
      {trenProducts && trenProducts.length > 0 ? (
        <FadeInUp>
          <Trend products={trenProducts} />
        </FadeInUp>
      ) : null}

      <FadeInUp>
        <Ads />
      </FadeInUp>

      {products && products.length > 0 ? (
        <FadeInUp>
          <Shop products={products} />
        </FadeInUp>
      ) : null}
      {reviews.data && reviews.data.length > 0 ? (
        <FadeInUp>
          <Testimonials reviews={reviews.data} />
        </FadeInUp>
      ) : null}

      <FadeInUp>
        <ContactUs />
      </FadeInUp>
    </div>
  );
}
