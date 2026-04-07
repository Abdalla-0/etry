"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Routes } from "@/constants/enums";
import { Link, usePathname } from "@/i18n/navigation";
import { Heart, Package, Settings2, User2 } from "lucide-react";
import { useTranslations } from "next-intl";

const NavTabs = () => {
  const pathname = usePathname().split("/").pop() || "profile";

  const t = useTranslations("profile.tabs");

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
    // {
    //   value: "wishlist",
    //   href: Routes.WISHLIST,
    //   icon: Heart,
    //   title: t("wishlist"),
    // },
    {
      value: "settings",
      href: Routes.PROFILE_SETTINGS,
      icon: Settings2,
      title: t("settings"),
    },
  ];

  return (
    <Tabs value={pathname}>
      <TabsList className="p-3 gap-2 md:gap-4 rounded-2xl md:rounded-full flex-wrap gap-y-4 bg-layer-gradient">
        {tabTriggerData.map((item, index) => (
          <TabsTrigger
            key={index}
            value={item.value}
            className={
              "text-base px-2 py-1 md:px-4 md:py-2 hover:bg-black/10 flex-0 transition-all duration-300"
            }
          >
            <Link href={item.href} className="flex items-center gap-1 max-sm:text-sm">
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
