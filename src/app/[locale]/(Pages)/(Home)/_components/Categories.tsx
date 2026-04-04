import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { actionGetCategories } from "@/server/categories/get";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";

const Categories = async () => {
  const locale = await getLocale();
  const categories = await actionGetCategories(locale, 3);
  const t = await getTranslations("homePage.categories");
  return (
    <section className="section-margin-lg section-padding bg-card">
      <div className="container">
        <div>
          <SectionHeader
            title={t("title")}
            subtitle={t("subtitle")}
            className="sm:text-center"
            containerClassName="lg:max-w-full sm:mx-auto"
          />
          <div className="element-center flex-wrap max-sm:flex-col gap-8 lg:gap-x-20">
            {categories && categories?.length > 0 ? (
              categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  imageSrc={category.image as string}
                  text={t("card.text")}
                  title={category.translations[0]?.title}
                  slug={category.slug}
                />
              ))
            ) : (
              <p>No Categories Found</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;

export const CategoryCard = ({
  imageSrc,
  text,
  title,
  slug,
}: {
  imageSrc: string;
  text: string;
  title: string;
  slug: string;
}) => {
  return (
    <Link href={`${Routes.SHOP}?category=${slug}`} className="-mb-10">
      <Image
        src={imageSrc}
        alt="Category Image"
        width={287}
        height={281}
        className="h-70.25 w-71.75"
      />
      <div className="element-center flex-col bg-background px-10 py-2 h-23 w-64 mx-auto relative -top-10">
        <span>{text}</span>
        <h3 className="text-primary">{title}</h3>
      </div>
    </Link>
  );
};
