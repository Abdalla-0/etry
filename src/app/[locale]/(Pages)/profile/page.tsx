import { auth } from "@/auth";

import { getTranslations } from "next-intl/server";
import QuickActions from "./_components/QuickActions";
import Stats from "./_components/Stats";

const ProfilePage = async () => {
  const session = await auth();
  const t = await getTranslations("profile.profile");

  return (
    <div className="space-y-6">
      <div className="grid gap-1">
        <h6>{t("overview.title", { name: session?.user.name ?? "" })}</h6>
        <p>{t("overview.subtitle")}</p>
      </div>
      <Stats t={t} />
      <QuickActions t={t} />
    </div>
  );
};

export default ProfilePage;
