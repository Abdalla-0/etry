"use client";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { useTranslations } from "next-intl";

const SocialProviders = () => {
  const t = useTranslations("auth");
  const socialLoginHandler = (provider: "google") => {
    signIn(provider, { redirectTo: Routes.PROFILE });
  };
  return (
    <>
      <Button
        onClick={() => socialLoginHandler("google")}
        type="button"
        size={"lg"}
        variant={"secondary"}
        className="text-xl font-medium"
      >
        {t("loginPage.google")}
      </Button>
    </>
  );
};

export default SocialProviders;
