import { auth } from "@/auth";
import NavTabs from "./_components/NavTabs";
import { redirect } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { getLocale } from "next-intl/server";
import { actionGetContactMessage } from "@/server/contact/get";

const AdminDashboardLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const session = await auth();
  const locale = await getLocale();
  if (session?.user?.role !== "ADMIN") redirect({ href: Routes.ROOT, locale });
  const { unreadCount } = await actionGetContactMessage({});

  return (
    <div className="section-margin">
      <div className="container max-w-250">
        <NavTabs unreadCount={unreadCount || 0} />
        <section className="mt-10 mx-auto">{children}</section>
      </div>
    </div>
  );
};

export default AdminDashboardLayout;
