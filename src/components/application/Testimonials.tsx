import ProductRate from "@/components/application/ProductRate";
import { SwiperComponent } from "@/components/shared/SwiperComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { cn } from "@/lib/utils";
import { Quote, User2 } from "lucide-react";
import { useTranslations } from "next-intl";

type Props = {
  className?: string;
  titleClassName?: string;
};
const Testimonials = ({ className, titleClassName = "text-5xl" }: Props) => {
  const t = useTranslations("shared.testimonials");
  return (
    <section className={cn("section-margin", className)}>
      <div className="container">
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-10">
          <SectionHeader
            title={t("title")}
            subtitle={t("subtitle")}
            description={t("description")}
            className="mb-0"
            titleClassName={titleClassName}
          />
          <SwiperComponent swiperClass="max-w-100 mx-auto xl:mx-20">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="relative flex flex-col gap-6 card-dashed bg-card mt-8 pt-12!"
              >
                <span className="absolute -top-8 start-4 size-15 rounded-full bg-primary element-center">
                  <Quote size={36} strokeWidth={0.6} className="text-black" />
                </span>
                <ProductRate />
                <p className="text-xl">{t("card.say")}</p>
                <div className="flex items-center gap-4">
                  <span className="element-center size-20 bg-muted rounded-full">
                    <User2 size={40} />
                  </span>
                  <div className="grid gap-1">
                    <span>{t("card.name")}</span>
                    <span>{t("card.role")}</span>
                  </div>
                </div>
              </div>
            ))}
          </SwiperComponent>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
