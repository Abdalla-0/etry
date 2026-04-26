import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import { Routes } from "@/constants/enums";
import {
  actionGetProductMetadata,
  actionGetSingleProduct,
} from "@/server/produscts/get";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { auth } from "@/auth";
import { actionGetProductReviews } from "@/server/reviews/get";
import { actionGetUserProductReview } from "@/server/reviews/getUserProductReview";
import ProductDetails from "./_components/ProductDetails";
import ProductOverview from "./_components/ProductOverview";

type Props = { params: Promise<{ slug: string; locale: string }> };

// meta data
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const { data } = await actionGetProductMetadata(slug, locale);
  return {
    title: data?.title || "Product Not Found",
    description: data?.description?.slice(0, 160) || "",

    openGraph: {
      // images: data?.mainImage ? [data.mainImage] : [],
      images: data?.mainImage
        ? [
            {
              url: data.mainImage,
              width: 1200,
              height: 630,
              alt: data?.title || "Product Not Found",
            },
          ]
        : [],
    },
  };
}

// main
const ProductPage = async ({ params }: Props) => {
  const { slug, locale } = await params;
  const product = await actionGetSingleProduct(slug, locale);

  if (!product) return notFound();
  

  const result = await actionGetProductReviews(product.id, {
    skip: 0,
    take: 5,
  });
  const reviews = result.success ? result.data : [];

  // user data
  const session = await auth();
  const userId = session?.user?.id;

  const existingReview = userId
    ? await actionGetUserProductReview(product.id)
    : null;

  const tShared = await getTranslations("shared");
  return (
    <div className="section-margin">
      <div className="container">
        <div className="grid gap-6">
          <BreadcrumbComponent
            href={Routes.ROOT}
            pagePrev={tShared("pages.home")}
            pageCurrent={`${product?.translations[0].title}`}
          />
          <ProductDetails product={product} />
          <ProductOverview
            product={product}
            userReview={existingReview}
            initialReviews={reviews}
            totalCount={result.totalCount}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
