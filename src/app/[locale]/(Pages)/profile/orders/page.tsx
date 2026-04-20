import { actionGetUserOrders } from "@/server/order/get";

import { DataTable } from "@/components/shared/DataTable/DataTable";
import { TSort } from "@/lib/types";
import { getColumns } from "./_components/columns";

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
      columns={getColumns}
      translationKey="orders"
      data={data || []}
      rowCount={totalCount || 0}
      pageNumber={currentPage}
    />
  );
};

export default page;
