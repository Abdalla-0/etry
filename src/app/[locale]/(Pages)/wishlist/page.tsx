import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { getLocale, getTranslations } from "next-intl/server";
import WishlistProducts from "./_components/WishlistProducts";
type Props = {
  searchParams: Promise<{
    pageNumber?: string;
  }>;
};
const WhishlistPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const { pageNumber } = params;

  //locale
  const locale = await getLocale();
  //translations
  const t = await getTranslations("wishlistPage");
  const tShared = await getTranslations("shared");
  return (
    <section className="section-margin">
      <div className="container">
        <div className="grid gap-6">
          <SectionHeader
            tag="h1"
            title={t("title")}
            containerClassName="mx-auto text-center"
          />
          <BreadcrumbComponent
            href={Routes.ROOT}
            pagePrev={tShared("pages.home")}
            pageCurrent={tShared("pages.wishlist")}
          />
          <WishlistProducts
            locale={locale}
            pageNumber={Number(pageNumber) || 1}
          />
        </div>
      </div>
    </section>
  );
};

export default WhishlistPage;
