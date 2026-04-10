import { actionGetWishlistCount } from "@/server/wishlist/get";
import CartHeader from "./Actions/CartHeader";
import SearchHeader from "./Actions/SearchHeader";
import UserActions from "./Actions/UserActions";
import WishlistHeader from "./Actions/WishlistHeader";
import { auth } from "@/auth";
const HeaderMobile = async () => {
  const session = await auth();
  const userId = session?.user?.id;
  const wishlistCount = userId ? await actionGetWishlistCount(userId) : 0;
  return (
    <header className="sm:hidden fixed bottom-0 left-0 w-full p-4 bg-card shadow-t-lg z-20 mt-13 md:mt-0">
      <div className="flex items-center justify-between gap-4">
        <CartHeader />
        <SearchHeader />
        <WishlistHeader wishlistCount={wishlistCount} />
        <UserActions />
      </div>
    </header>
  );
};

export default HeaderMobile;
