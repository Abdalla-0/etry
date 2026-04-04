import Image from "next/image";
import AdsSrc from "@/assets/images/home/ads.png";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";

const Ads = () => {
  const t = useTranslations("homePage.ads");
  return (
    <section className="section-margin-lg flex flex-col md:flex-row">
      <div className="relative order-first md:order-0 basis-1/2 xl:basis-auto">
        <Image
          src={AdsSrc}
          alt="Ads Image"
          className="min-h-60 h-full object-cover"
        />
        <span className="absolute inset-0 bg-linear-to-t md:bg-linear-to-l ar:md:bg-linear-to-r from-background to-transparent bg-black/20" />
      </div>
      <div className="basis-1/2 xl:basis-auto flex flex-col justify-center px-4 xl:px-10 py-8 xl:py-10 bg-linear-to-t md:bg-linear-to-l ar:md:bg-linear-to-r from-card via-muted dark:via-background/80 to-transparent">
        <h2 className="text-4xl lg:text-5xl xl:text-[56px] [text-stroke:1px_var(--primary)] [-webkit-text-stroke:1px_var(--primary)] text-transparent ar:text-primary mb-2">
          {t("title")}
        </h2>
        <p className="lg:text-xl xl:text-3xl text-foreground mb-6 leading-loose">
          {t("description")}
        </p>
        <Button
          variant="outline"
          className="lg:text-2xl py-6 lg:py-10 px-15 lg:px-20 h4 border-primary w-fit"
          asChild
        >
          <Link href={Routes.SHOP}>{t("action")}</Link>
        </Button>
      </div>
    </section>
  );
};

export default Ads;
