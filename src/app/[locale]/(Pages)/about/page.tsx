import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { useTranslations } from "next-intl";
import Testimonials from "@/components/application/Testimonials";
import FadeInUp from "@/components/application/Animation/FadeInUp";

const AboutPage = () => {
  const t = useTranslations("aboutPage");
  const tShared = useTranslations("shared");
  const cards = [
    {
      title: t("cards.vision.title"),
      description: t("cards.vision.description"),
    },
    { title: t("cards.goal.title"), description: t("cards.goal.description") },
    {
      title: t("cards.challenges.title"),
      description: t("cards.challenges.description"),
    },
  ];
  return (
    <FadeInUp>
      <div className="section-margin">
        <div className="container">
          <div className="grid gap-6">
            <SectionHeader
              tag="h1"
              title={t("title")}
              containerClassName="mx-auto text-center"
            />
            <BreadcrumbComponent
              href={Routes.ROOT}
              pagePrev={tShared("pages.home")}
              pageCurrent={tShared("pages.about")}
            />
            <div>
              <section>
                <SectionHeader
                  title={t("story.title")}
                  description={t("story.description")}
                  titleClassName="text-5xl!"
                />
              </section>
              <section className="mb-10">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cards.map((card, i) => (
                    <div
                      key={i}
                      className="element-center flex-col gap-2 text-center border border-style p-10 rounded-2xl"
                    >
                      <h3>{card.title}</h3>
                      <p className="text-xl">{card.description}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section>
                <SectionHeader
                  title={t("offer.title")}
                  description={t("offer.description")}
                  titleClassName="text-5xl!"
                />
              </section>
            </div>
          </div>
        </div>
        <Testimonials className="mt-8!" titleClassName="text-5xl!" />
      </div>
    </FadeInUp>
  );
};

export default AboutPage;
