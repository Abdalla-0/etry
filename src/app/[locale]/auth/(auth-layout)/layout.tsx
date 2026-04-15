"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Routes } from "@/constants/enums";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const activeTab = pathname.includes("register") ? "register" : "login";
  const t = useTranslations("shared.pages");
  return (
    <div className="container section-margin">
      <div className="mx-auto max-w-200 py-10 px-4 md:px-10 rounded-2xl md:rounded-3xl bg-gradient">
        <Tabs value={activeTab}>
          <TabsList className="w-full p-4">
            <TabsTrigger value="login" className="p-0">
              <Link href={Routes.LOGIN} className="block w-full px-4 py-2 md:py-3">{t("login")}</Link>
            </TabsTrigger>

            <TabsTrigger value="register" className="p-0">
              <Link href={Routes.REGISTER} className="block w-full px-4 py-2 md:py-3">{t("register")}</Link>
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="mt-10 element-center mx-auto">
          <section className="w-full max-w-120">{children}</section>
        </div>
      </div>
    </div>
  );
}
