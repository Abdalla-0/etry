import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { actionGetProducts } from "@/server/produscts/get";
import { PlusCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

const AdminProductsPage = async () => {
  const locale = await getLocale();
  const {products} = await actionGetProducts(locale);
  const t = await getTranslations("admin");
  return (
    <div className="space-y-5">
      <Button asChild>
        <Link href={Routes.ADMIN_PRODUCTS_ADD}>
          {t("actions.addProduct")} <PlusCircle />
        </Link>
      </Button>
      <div className="flex items-center flex-wrap gap-4">
        {products && products?.length > 0 ? (
          products?.map((item) => (
            <Link
              key={item.id}
              href={`${Routes.ADMIN_PRODUCTS_UPDATE}/${item.slug}`}
            >
              {item?.translations[0]?.title}
            </Link>
          ))
        ) : (
          <p>{t("messages.noProducts")}</p>
        )}
      </div>
    </div>
  );
};

export default AdminProductsPage;
