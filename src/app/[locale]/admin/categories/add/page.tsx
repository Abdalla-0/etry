import CategoriesForm from "../../_components/CategoryForm";

const AddCategoryPage = () => {
  return (
    <div className="space-y-5">
      <h1 className="text-center">Add Category</h1>
      <CategoriesForm type="add" />
    </div>
  );
};

export default AddCategoryPage;
