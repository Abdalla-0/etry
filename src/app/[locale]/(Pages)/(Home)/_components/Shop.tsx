import ProductList from "@/components/application/Product/ProductList";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { useTranslations } from "next-intl";

const Shop = () => {
  const t = useTranslations("homePage.shop");
  return (
    <section className="section-margin-lg">
      <div className="container">
        <div>
          <SectionHeader
            title={t("title")}
            subtitle={t("subtitle")}
            action={true}
          />
          <ProductList options={{ limit: 4 }} />
        </div>
      </div>
    </section>
  );
};

export default Shop;
