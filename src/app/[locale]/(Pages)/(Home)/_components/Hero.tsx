import HeroImg from "@/assets/images/home/hero.png";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
const Hero = () => {
  const t = useTranslations("homePage.hero");
  return (
    <section className="pt-10 bg-linear-to-b from-card to-transparent">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="grid gap-8">
            <div>
              <h1 className="mb-4 bg-linear-to-r ar:bg-linear-to-l from-primary to-foreground/80 bg-clip-text text-transparent">
                {t("title")}
              </h1>
              <p className="text-2xl mb-4">{t("subtitle")}</p>
            </div>
            <div className="flex gap-4">
              <Button asChild size={"lg"} className="text-lg">
                <Link href={Routes.SHOP}>{t("btn-shop")}</Link>
              </Button>
              <Button variant="outline" asChild size={"lg"} className="text-lg">
                <Link href={Routes.ABOUT}>{t("btn-about")}</Link>
              </Button>
            </div>
          </div>
          <div className="order-first md:order-0 p-4 overflow-hidden">
            <Image
              src={HeroImg}
              alt="Hero Image"
              className="-rotate-6 mx-auto lg:max-w-120"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
