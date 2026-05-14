"use client";

import ContactForm from "@/components/application/Contact/ContactForm";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { useTranslations } from "next-intl";
import Image from "next/image";
import ImgSrc from "@/assets/images/shared/contact.jpg";
import { THomePageSettings } from "@/lib/types";
type Props = {
  data: THomePageSettings["contact"];
};
const ContactUs = ({ data }: Props) => {
  const t = useTranslations("homePage.contact");

  return (
    <section className="section-margin grid grid-cols-1 lg:grid-cols-5">
      <div className="lg:col-span-2 relative order-first lg:order-0 hidden lg:block">
        <Image
          src={data?.image || ImgSrc}
          alt="Contact Image"
          width={3467}
          height={5067}
          className="max-h-220 h-full object-cover"
        />
        <span className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-l ar:lg:bg-linear-to-r from-background to-transparent bg-black/20" />
      </div>
      <div className="lg:col-span-3 flex flex-col justify-center px-4 lg:px-10 py-8 lg:py-10 bg-linear-to-t lg:bg-linear-to-l ar:lg:bg-linear-to-r from-card via-muted dark:via-background/80 to-transparent">
        <div>
          <SectionHeader
            tag="h2"
            title={data?.title || t("title")}
            description={data?.description || t("description")}
            containerClassName="mx-auto text-center max-w-3xl"
            className="mb-10"
          />
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
