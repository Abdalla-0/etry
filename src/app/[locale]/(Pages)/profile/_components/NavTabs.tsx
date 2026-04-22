"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Routes } from "@/constants/enums";
import { Link, usePathname } from "@/i18n/navigation";
import { Package, Settings2, Star, User2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo } from "react";

const NavTabs = () => {
  const pathname = usePathname();

  const t = useTranslations("profile.tabs");

  const activeTab = useMemo(() => {
    if (pathname.includes(Routes.PROFILE_ORDERS)) return "orders";
    if (pathname.includes(Routes.PROFILE_REVIEWS)) return "reviews";
    if (pathname.includes(Routes.PROFILE_SETTINGS)) return "settings";
    return "profile";
  }, [pathname]);

  const tabTriggerData = [
    {
      value: "profile",
      href: Routes.PROFILE,
      icon: User2,
      title: t("profile"),
    },
    {
      value: "orders",
      href: Routes.PROFILE_ORDERS,
      icon: Package,
      title: t("orders"),
    },
    {
      value: "reviews",
      href: Routes.PROFILE_REVIEWS,
      icon: Star,
      title: t("reviews"),
    },
    {
      value: "settings",
      href: Routes.PROFILE_SETTINGS,
      icon: Settings2,
      title: t("settings"),
    },
  ];

  return (
    <Tabs value={activeTab}>
      <TabsList className="p-3 gap-2 md:gap-4 rounded-2xl md:rounded-full flex-wrap gap-y-4 bg-layer-gradient">
        {tabTriggerData.map((item, index) => (
          <TabsTrigger
            key={index}
            value={item.value}
            className={
              "text-base px-2 py-1 md:px-4 md:py-2 hover:bg-black/10 flex-0 transition-all duration-300"
            }
          >
            <Link
              href={item.href}
              className="flex items-center gap-1 max-sm:text-sm"
            >
              <item.icon className="size-5" />
              <span>{item.title}</span>
            </Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};

export default NavTabs;
