import Logo from "@/components/application/Logo";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { useTranslations } from "next-intl";
import { Mail, MessageCircle, Phone } from "lucide-react";
type Props = {
  logoUrl?: string;
  phone?: string;
  email?: string;
};
const Footer = ({ logoUrl, phone, email }: Props) => {
  const t = useTranslations();
  const footer = "footer";
  const pages = "shared.pages";

  const footerSections = [
    {
      title: `${footer}.sections.quickLinks`,
      links: [
        { name: `${pages}.home`, href: Routes.ROOT },
        { name: `${pages}.shop`, href: Routes.SHOP },
        { name: `${pages}.about`, href: Routes.ABOUT },
      ],
    },
  ];
  return (
    <footer className="section-margin-lg p-4 lg:pt-10 bg-layer-gradient">
      <div className="container">
        <div className="grid gap-6">
          <div className="grid md:grid-cols-3 gap-10">
            {/* Logo & Description */}
            <div className="grid gap-4">
              <Logo url={logoUrl} />
              <p>{t(`${footer}.description`)}</p>
            </div>
            {/* Quick Links */}
            {footerSections.map((section, index) => (
              <div key={index} className="grid md:justify-center gap-4">
                <h3 className="text-primary text-xl">{t(section.title)}</h3>
                <ul className="grid gap-3">
                  {section.links.map((link, index) => (
                    <li key={index}>
                      <Link
                        href={link.href}
                        className="transition-all hover:text-primary"
                      >
                        {t(link.name)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Customer Support */}
            <div className="grid md:justify-center gap-4">
              <h3 className="text-primary text-xl">
                {t(`${footer}.sections.customerSupport`)}
              </h3>
              <ul className="grid gap-4">
                {/* التليفون */}
                {phone && (
                  <li className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <Phone className="w-4 h-4 text-primary" />
                    </div>
                    <a
                      href={`tel:${phone}`}
                      className="dir-ltr hover:text-primary transition-all"
                    >
                      {phone}
                    </a>
                  </li>
                )}

                {/* الإيميل */}
                {email && (
                  <li className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <Mail className="w-4 h-4 text-primary" />
                    </div>
                    <a
                      href={`mailto:${email}`}
                      className="hover:text-primary transition-all break-all"
                    >
                      {email}
                    </a>
                  </li>
                )}

                {/* رابط تواصل معنا */}
                <li>
                  <Link
                    href={Routes.CONTACT || "#"}
                    className="flex items-center gap-3 hover:text-primary transition-all"
                  >
                    <div className="bg-primary/10 p-2 rounded-full">
                      <MessageCircle className="w-4 h-4 text-primary" />
                    </div>
                    {t(`${footer}.links.contact`)}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="text-center border-t border-solid border-muted/50 dark:border-muted/20 pt-4">
            &copy; {t(`${footer}.copyright.copyright`)} 2025,{" "}
            {t(`${footer}.copyright.rights`)}{" "}
            <span className="text-primary h6">
              {t(`${footer}.copyright.brand`)}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
