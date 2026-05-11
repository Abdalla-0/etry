import Logo from "@/components/application/Logo";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { useTranslations } from "next-intl";

const Footer = ({ logoUrl }: { logoUrl?: string }) => {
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
    {
      title: `${footer}.sections.customerSupport`,
      links: [
        { name: "footer.links.support", href: "#" },
        { name: "footer.links.delivery", href: "#" },
        { name: "footer.links.terms", href: "#" },
      ],
    },
  ];
  return (
    <footer className="section-margin-lg p-4 lg:pt-10 bg-layer-gradient">
      <div className="container">
        <div className="grid gap-6">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="grid gap-4">
              <Logo url={logoUrl} />
              <p>{t(`${footer}.description`)}</p>
            </div>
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
