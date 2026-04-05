import CartHeader from "./Actions/CartHeader";
import SearchHeader from "./Actions/SearchHeader";
import UserActions from "./Actions/UserActions";
import WishlistHeader from "./Actions/WishlistHeader";
const HeaderMobile = () => {
  return (
    <header className="sm:hidden fixed bottom-0 left-0 w-full p-4 bg-card shadow-t-lg z-20 mt-13 md:mt-0">
      <div className="flex items-center justify-between gap-4">
        <CartHeader />
        <SearchHeader />
        <WishlistHeader />
        <UserActions />
      </div>
    </header>
  );
};

export default HeaderMobile;
