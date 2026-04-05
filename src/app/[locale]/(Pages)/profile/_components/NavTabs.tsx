"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Routes } from "@/constants/enums";
import { Link, usePathname } from "@/i18n/navigation";
import { ChartPie, LogOut, Package, Settings2, User2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { actionLogout } from "@/server/auth";
import { Button } from "@/components/ui/button";

const NavTabs = () => {
  const pathname = usePathname().split("/").pop() || "profile";

  const t = useTranslations("shared.pages.profile");

  const tabTriggerData = [
    {
      value: "profile",
      href: Routes.PROFILE,
      icon: User2,
      title: t("main"),
    },
    {
      value: "orders",
      href: Routes.PROFILE_ORDERS,
      icon: Package,
      title: t("orders"),
    },
    {
      value: "analytics",
      href: Routes.PROFILE_ANALYTICS,
      icon: ChartPie,
      title: t("analytics"),
    },
    {
      value: "settings",
      href: Routes.PROFILE_SETTINGS,
      icon: Settings2,
      title: t("settings"),
    },
  ];

  return (
    <Tabs value={pathname}>
      <TabsList className="p-3 gap-2 md:gap-4 rounded-2xl md:rounded-full flex-wrap mx-auto">
        {tabTriggerData.map((item, index) => (
          <TabsTrigger
            key={index}
            value={item.value}
            className={
              "text-base px-2 py-1 md:px-4 md:py-2 hover:bg-black/10 flex-0 transition-all duration-300"
            }
          >
            <Link href={item.href} className="flex items-center gap-2">
              <item.icon className="size-5" />
              {item.title}
            </Link>
          </TabsTrigger>
        ))}
        <Button variant={"destructive"} onClick={actionLogout}>
          {t("logout")}
          <LogOut className="size-5 rtl:rotate-180" />
        </Button>
      </TabsList>
    </Tabs>
  );
};

export default NavTabs;
