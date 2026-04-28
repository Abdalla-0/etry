import { DataTable } from "@/components/shared/DataTable/DataTable";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { actionGetProducts } from "@/server/produscts/get";
import { PlusCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { GetColumns } from "./_components/columns";
import { SortOption, TSort } from "@/lib/types";

type Props = {
  searchParams: Promise<{
    limit?: number;
    pageNumber?: number;
    search?: string;
    sortField?: string;
    sortOrder?: string;
  }>;
};

const AdminProductsPage = async ({ searchParams }: Props) => {
  // extract params
  const { pageNumber, search, sortField, sortOrder } = await searchParams;
  // get data from params
  const currentPage = Number(pageNumber) || 1;
  const currentSearch = search || "";
  const sortOption = {
    field: sortField || "createdAt",
    order: sortOrder || "desc",
  };
  const locale = await getLocale();

  // get products list
  const { products, totalCount } = await actionGetProducts(locale, {
    pageNumber: currentPage,
    search: currentSearch,
    sort: sortOption as TSort,
  });
  const t = await getTranslations();

  const sortOptions: SortOption[] = [
    {
      label: t("tables.products.sort.newst"),
      field: "createdAt",
      order: "desc",
    },
    {
      label: t("tables.products.sort.oldest"),
      field: "createdAt",
      order: "asc",
    },
    {
      label: t("tables.products.sort.priceHighToLow"),
      field: "price",
      order: "desc",
    },
    {
      label: t("tables.products.sort.priceLowToHigh"),
      field: "price",
      order: "asc",
    },
  ];

  return (
    <div className="space-y-5">
      <Button asChild>
        <Link href={Routes.ADMIN_PRODUCTS_ADD}>
          {t("admin.actions.addProduct")} <PlusCircle />
        </Link>
      </Button>
      <DataTable
        columns={GetColumns}
        translationKey="products"
        data={products || []}
        rowCount={totalCount || 0}
        pageNumber={currentPage}
        sortOptions={sortOptions}
      />
    </div>
  );
};

export default AdminProductsPage;
