import SectionHeader from "@/components/shared/Text/SectionHeader";
import { useTranslations } from "next-intl";
import LoginForm from "./_components/LoginForm";

const LoginPage = () => {
  const t = useTranslations("auth");
  return (
    <>
      <SectionHeader
        className="justify-center! text-center"
        title={t("loginPage.title")}
        description={t("loginPage.description")}
        descriptionClassName="text-base"
      />
      <LoginForm />
    </>
  );
};

export default LoginPage;
