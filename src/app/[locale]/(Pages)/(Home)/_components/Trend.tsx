import ProductList from "@/components/application/Product/ProductList";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { useTranslations } from "next-intl";

const Trend = () => {
  const t = useTranslations("homePage.trend");
  return (
    <section className="section-margin-lg">
      <div className="container">
        <div>
          <SectionHeader
            title={t("title")}
            subtitle={t("subtitle")}
            action={true}
            actionLink={Routes.SHOP}
          />
          <ProductList
            className="lg:grid-cols-3"
            options={{ category: "trend", limit: 4 }}
            route={Routes.SHOP}
          />
        </div>
      </div>
    </section>
  );
};

export default Trend;
