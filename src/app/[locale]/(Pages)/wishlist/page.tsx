import { getLocale } from "next-intl/server";
import WishlistContent from "./_components/WishlistContent";
type Props = {
  searchParams: Promise<{
    pageNumber?: string;
  }>;
};
const WhishlistPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const { pageNumber } = params;

  //locale
  const locale = await getLocale();
  return (
    <section className="section-margin">
      <div className="container">
        <WishlistContent locale={locale} pageNumber={Number(pageNumber) || 1} />
      </div>
    </section>
  );
};

export default WhishlistPage;
