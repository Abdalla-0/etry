import { SwiperComponent } from "@/components/shared/SwiperComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { BadgeCheckIcon } from "lucide-react";
import { useTranslations } from "next-intl";

const Features = () => {
  const t = useTranslations("homePage.features");
  return (
    <section className="section-margin-lg mb-20">
      <div className="container">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-10">
          <SectionHeader
            title={t("title")}
            subtitle={t("subtitle")}
            description={t("description")}
            className="mb-0"
            titleClassName="text-5xl"
          />
          <SwiperComponent swiperClass="max-w-100 mx-auto xl:mx-20">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center text-center gap-2 card-dashed"
              >
                <BadgeCheckIcon size={80} strokeWidth={0.5} className="mb-2" />
                <h3>{t("card.title")}</h3>
                <p>{t("card.description")}</p>
              </div>
            ))}
          </SwiperComponent>
        </div>
      </div>
    </section>
  );
};

export default Features;
