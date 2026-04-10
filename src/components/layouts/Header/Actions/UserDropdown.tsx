"use client";

import { useRouter } from "@/i18n/navigation";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Routes } from "@/constants/enums";
import { actionLogout } from "@/server/auth";
import { useTranslations } from "next-intl";
import { Session } from "next-auth";

const UserDropdown = ({ user }: { user: Session["user"] | null }) => {
  const t = useTranslations("navbar");
  const router = useRouter();

  return (
    <>
      {user ? (
        <>
          <DropdownMenuItem onClick={() => router.push(Routes.PROFILE)} className="w-full ar:justify-end">
            {t("profile")}
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push(Routes.PROFILE_ORDERS)} className="ar:justify-end">
            {t("orders")}
          </DropdownMenuItem>

          <DropdownMenuItem onClick={actionLogout} className="w-full ar:justify-end">
            {t("logout")}
          </DropdownMenuItem>
        </>
      ) : (
        <>
          <DropdownMenuItem onClick={() => router.push(Routes.LOGIN)} className="w-full ar:justify-end">
            {t("login")}
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push(Routes.REGISTER)} className="w-full ar:justify-end">
            {t("register")}
          </DropdownMenuItem>
        </>
      )}
    </>
  );
};

export default UserDropdown;
