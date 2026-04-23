import { actionGetUserOrders } from "@/server/order/get";

import { DataTable } from "@/components/shared/DataTable/DataTable";
import { TSort } from "@/lib/types";
import { GetColumns } from "./_components/columns";
import { getTranslations } from "next-intl/server";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("profile.orders"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

type Props = {
  searchParams: Promise<{
    limit?: number;
    pageNumber?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
  }>;
};

const page = async ({ searchParams }: Props) => {
  // extract params
  const { pageNumber, search, sortField, sortOrder } = await searchParams;
  // get data from params
  const currentPage = Number(pageNumber) || 1;
  const currentSearch = search || "";
  const sortOption = {
    field: sortField || "createdAt",
    order: sortOrder || "desc",
  };

  // get user orders
  const { data, totalCount } = await actionGetUserOrders({
    pageNumber: currentPage,
    search: currentSearch,
    sort: sortOption as TSort,
  });

  return (
    <DataTable
      columns={GetColumns}
      translationKey="orders"
      data={data || []}
      rowCount={totalCount || 0}
      pageNumber={currentPage}
    />
  );
};

export default page;
