import { SwiperComponent } from "@/components/shared/SwiperComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { BadgeCheckIcon, FlaskConicalIcon, HistoryIcon } from "lucide-react";
import { useTranslations } from "next-intl";

const Features = () => {
  const t = useTranslations("homePage.features");
  const featuresData = [
    {
      id: 1,
      icon: <FlaskConicalIcon size={80} strokeWidth={0.5} className="mb-2" />,
      tKey: "card-1",
    },
    {
      id: 2,
      icon: <BadgeCheckIcon size={80} strokeWidth={0.5} className="mb-2" />,
      tKey: "card-2",
    },
    {
      id: 3,
      icon: <HistoryIcon size={80} strokeWidth={0.5} className="mb-2" />,
      tKey: "card-3",
    },
  ];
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
            {featuresData.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center text-center gap-2 card-dashed overflow-hidden"
              >
                {item.icon}

                <h3>{t(`${item.tKey}.title`)}</h3>
                <p className="min-h-18">{t(`${item.tKey}.description`)}</p>
              </div>
            ))}
          </SwiperComponent>
        </div>
      </div>
    </section>
  );
};

export default Features;
