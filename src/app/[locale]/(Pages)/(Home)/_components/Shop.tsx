import ProductList from "@/components/application/Product/ProductList";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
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
          <ProductList options={{ limit: 4 }} route={Routes.SHOP} />
        </div>
      </div>
    </section>
  );
};

export default Shop;
