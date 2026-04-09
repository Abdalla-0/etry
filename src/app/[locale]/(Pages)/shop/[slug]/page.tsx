import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import { Routes } from "@/constants/enums";
import { actionGetSingleProduct } from "@/server/produscts/get";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { auth } from "@/auth";
import { actionGetUserProductReview } from "@/server/reviews/getUserProductReview";
import ProductDetails from "./_components/ProductDetails";
import ProductOverview from "./_components/ProductOverview";
import { actionGetProductReviews } from "@/server/reviews/get";

type Props = { params: Promise<{ slug: string; locale: string }> };

const ProductPage = async ({ params }: Props) => {
  const { slug, locale } = await params;
  const product = await actionGetSingleProduct(slug, locale);

  if (!product) return notFound();

  const result = await actionGetProductReviews(product.id, {
    skip: 0,
    take: 2,
  });
  const reviews = result.success ? result.data : [];

  // user data
  const session = await auth();
  const userId = session?.user?.id;

  const existingReview = userId
    ? await actionGetUserProductReview(product.id, userId)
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
