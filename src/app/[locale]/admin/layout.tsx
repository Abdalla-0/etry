import NavTabs from "./_components/NavTabs";

const AdminDashboardLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className="section-margin">
      <div className="container max-w-250">
        <NavTabs />
        <section className="mt-10 mx-auto">{children}</section>
      </div>
    </div>
  );
};

export default AdminDashboardLayout;
