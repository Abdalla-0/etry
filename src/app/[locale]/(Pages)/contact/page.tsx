import ContactForm from "@/components/application/Contact/ContactForm";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import ImgSrc from "@/assets/images/shared/contact.jpg";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("contact.title"),
    description: t("contact.description"),
  };
}

const ContactUsPage = async () => {
  const t = await getTranslations("contactPage");
  return (
    <section className="section-margin">
      <SectionHeader
        tag="h2"
        title={t("title")}
        description={t("description")}
        containerClassName="mx-auto text-center max-w-3xl"
        className="mb-10"
      />
      <div className="grid grid-cols-1 lg:grid-cols-5">
        <div className="lg:col-span-2 relative order-first lg:order-0 hidden lg:block">
          <Image
            src={ImgSrc}
            alt="Contact Image"
            className="max-h-220 h-full object-cover"
          />
          <span className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-l ar:lg:bg-linear-to-r from-background to-transparent bg-black/20" />
        </div>
        <div className="lg:col-span-3 flex flex-col justify-center px-4 lg:px-10 py-8 lg:py-10 bg-linear-to-t lg:bg-linear-to-l ar:lg:bg-linear-to-r from-card via-muted dark:via-background/80 to-transparent">
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUsPage;
