import ProductGridList from "@/components/application/Product/ProductGridList";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { TProduct } from "@/lib/types";
import { useTranslations } from "next-intl";

type Props = {
  products: TProduct[];
};
const Trend = ({ products }: Props) => {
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
          <ProductGridList items={products} />
        </div>
      </div>
    </section>
  );
};

export default Trend;
