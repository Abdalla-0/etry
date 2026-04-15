import { Routes } from "@/constants/enums";
import { actionGetContactMessage } from "@/server/contact/get";
import { getLocale } from "next-intl/server";
import ContactMessagesTable from "./_components/ContactMessagesTable";

type Props = {
  searchParams: Promise<{ pageNumber?: string; searchText?: string }>;
};

const AdminMessagesPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const pageNumber = Math.max(1, Number(params.pageNumber) || 1);

  const { data, totalPages } = await actionGetContactMessage({
    pageNumber,
    limit: 10,
  });

  const locale = await getLocale();

  const messages = data?.map((item) => ({
    ...item,
    createdAt: item.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-5">
      <ContactMessagesTable
        items={messages || []}
        totalPages={totalPages || 1}
        pageNumber={pageNumber || 1}
        route={Routes.ADMIN_MESSAGES}
        locale={locale}
      />
    </div>
  );
};

export default AdminMessagesPage;
