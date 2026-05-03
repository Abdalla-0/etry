"use client";
import { NavItems } from "@/constants/data";
import { Routes } from "@/constants/enums";
import { UserRole } from "@/generated/prisma/enums";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";

const Navbar = () => {
  const t = useTranslations("shared.pages");
  const pathname = usePathname();
  const session = useSession();
  const isAdminRoute = pathname.startsWith(Routes.ADMIN);
  
  return (
    <ul className="hidden lg:flex gap-6">
      {NavItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <li key={item.key}>
            <Link
              href={item.href}
              className={cn(
                "relative text-foreground dark:text-primary",
                "before:content-[''] before:absolute before:-bottom-2 before:h-px before:w-0 before:bg-primary before:transition-all before:duration-300 hover:before:w-full",
                isActive && "before:w-full",
              )}
            >
              {t(item.key)}
            </Link>
          </li>
        );
      })}
      {session.data?.user?.role === UserRole.ADMIN && (
        <li>
          <Link
            href={Routes.ADMIN_PRODUCTS}
            className={cn(
              "relative text-foreground dark:text-primary",
              "before:content-[''] before:absolute before:-bottom-2 before:h-px before:w-0 before:bg-primary before:transition-all before:duration-300 hover:before:w-full",
              isAdminRoute && "before:w-full",
            )}
          >
            {t("dashboard")}
          </Link>
        </li>
      )}
    </ul>
  );
};

export default Navbar;
