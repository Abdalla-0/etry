import Logo from "@/components/application/Logo";
import { NavItems } from "@/constants/data";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { FC } from "react";
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideMenu: FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const sidebarRef = useOutsideClick<HTMLDivElement>(onClose);
  const t = useTranslations("shared.pages");
  const locale = useLocale();
  const isRTL = locale === "ar";
  return (
    <div
      className={cn(
        "fixed inset-y-0 h-screen start-0 z-50 w-full bg-black/50 text-foreground shadow-xl transition-all duration-300",
        isRTL ? "translate-x-full" : "-translate-x-full",
        isOpen && "translate-x-0",
      )}
    >
      <div
        ref={sidebarRef}
        className="max-sm:w-60 flex flex-col gap-6 min-w-72 max-w-96 bg-background h-screen p-10 border-e border-e-border"
      >
        <div className="flex items-center justify-between gap-5">
          <Logo />
          <button
            onClick={onClose}
            className="text-foreground hover:text-primary/80 transition-all cursor-pointer"
          >
            <X />
          </button>
        </div>

        <div className="flex flex-col space-y-3.5 font-semibold tracking-wide">
          {NavItems?.map((item) => (
            <Link
              href={item?.href}
              key={item?.key}
              className={cn(
                "transition-all hover:text-primary",
                pathname === item?.href && "text-primary",
              )}
              onClick={onClose}
            >
              {t(item.key)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SideMenu;
