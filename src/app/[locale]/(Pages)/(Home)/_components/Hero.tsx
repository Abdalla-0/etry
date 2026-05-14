import HeroImg from "@/assets/images/home/hero.png";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { THomePageSettings } from "@/lib/types";
import { useTranslations } from "next-intl";
import Image from "next/image";
type Props = {
  data: THomePageSettings["hero"];
};

const Hero = ({ data }: Props) => {
  const t = useTranslations("homePage.hero");

  return (
    <section className="pt-10 bg-linear-to-b from-card to-transparent">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="grid gap-8">
            <div>
              <h1 className="mb-4 bg-linear-to-r ar:bg-linear-to-l from-primary to-foreground/80 bg-clip-text text-transparent">
                {data.title || t("title")}
              </h1>
              <p className="text-2xl mb-4">
                {data.description || t("subtitle")}
              </p>
            </div>
            <div className="flex gap-4">
              <Button asChild size={"lg"} className="text-lg">
                <Link href={data.button1Link || Routes.SHOP}>
                  {data.button1Text || t("btn-shop")}
                </Link>
              </Button>
              <Button variant="outline" asChild size={"lg"} className="text-lg">
                <Link href={data.button2Link || Routes.ABOUT}>
                  {data.button1Text || t("btn-about")}
                </Link>
              </Button>
            </div>
          </div>
          <div className="order-first md:order-0 p-4 overflow-hidden">
            <Image
              src={data.image || HeroImg}
              alt="Hero Image"
              width={480}
              height={480}
              className="-rotate-6 mx-auto lg:max-w-120"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
