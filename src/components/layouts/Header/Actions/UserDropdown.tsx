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
          <DropdownMenuItem onClick={() => router.push(Routes.PROFILE)}>
            {t("profile")}
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push(Routes.PROFILE_ORDERS)}>
            {t("orders")}
          </DropdownMenuItem>

          <DropdownMenuItem onClick={actionLogout}>
            {t("logout")}
          </DropdownMenuItem>
        </>
      ) : (
        <>
          <DropdownMenuItem onClick={() => router.push(Routes.LOGIN)}>
            {t("login")}
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => router.push(Routes.REGISTER)}>
            {t("register")}
          </DropdownMenuItem>
        </>
      )}
    </>
  );
};

export default UserDropdown;
