import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { actionGetCategories } from "@/server/categories/get";
import { PlusCircle } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";


const AdminCategoriesPage = async () => {
  const locale = await getLocale();
  const categories = await actionGetCategories(locale);
  const t = await getTranslations("admin");
  return (
    <div className="space-y-5">
      <Button asChild>
        <Link href={Routes.ADMIN_CATEGORIES_ADD}>
          {t("actions.addCategory")} <PlusCircle />
        </Link>
      </Button>
      <div className="flex items-center gap-4">
        {categories && categories?.length > 0 ? (
          categories?.map((category) => (
            <Link
              key={category.id}
              href={`${Routes.ADMIN_CATEGORIES_UPDATE}/${category.slug}`}
            >
              {category?.translations[0]?.title}
            </Link>
          ))
        ) : (
          <p>{t("messages.noCategories")}</p>
        )}
      </div>
    </div>
  );
};

export default AdminCategoriesPage;
