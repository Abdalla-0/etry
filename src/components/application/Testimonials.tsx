import ProductRate from "@/components/application/ProductRate";
import { SwiperComponent } from "@/components/shared/SwiperComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { TTestiomnialsReviews } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Quote, User2 } from "lucide-react";
import { useTranslations } from "next-intl";

type Props = {
  reviews: TTestiomnialsReviews[];
  className?: string;
  titleClassName?: string;
};
const Testimonials = ({
  className,
  titleClassName = "text-5xl",
  reviews,
}: Props) => {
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
            {reviews &&
              reviews.length > 0 &&
              reviews.map((item, index) => (
                <div
                  key={index}
                  className="relative flex flex-col gap-6 card-dashed bg-gradient mt-8 pt-12!"
                >
                  <span className="absolute -top-8 start-4 size-15 rounded-full bg-primary element-center">
                    <Quote size={36} strokeWidth={0.6} className="text-black" />
                  </span>
                  <ProductRate rating={item.rating} />
                  <p className="line-clamp-7 text-xl min-h-18">{item.comment}</p>
                  <div className="flex items-center gap-4">
                    <span className="element-center size-20 bg-muted rounded-full">
                      <User2 size={40} />
                    </span>
                    <div className="flex-1">
                      <span>{item.user.name}</span>
                      <p className="text-muted line-clamp-1">
                        {item.product.translations[0]?.title}
                      </p>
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
