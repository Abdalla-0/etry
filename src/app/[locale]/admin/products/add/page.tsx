import { actionGetCategories } from "@/server/categories/get";
import ProductsForm from "../../_components/ProductForm";
import { getLocale } from "next-intl/server";

const AddProductPage = async () => {
  const locale = await getLocale();
  const categories = await actionGetCategories(locale, 4);
  // const sizes = await actionGetCategories(locale, 4);
  return (
    <div className="space-y-5">
      <h1 className="text-center">Add Product</h1>
      <ProductsForm type="add" categories={categories ?? []} />
    </div>
  );
};

export default AddProductPage;
