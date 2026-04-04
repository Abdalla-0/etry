import { Heart, User2 } from "lucide-react";
import CartHeader from "./Actions/CartHeader";
import SearchHeader from "./Actions/SearchHeader";
const HeaderMobile = () => {
  return (
    <header className="sm:hidden fixed bottom-0 left-0 w-full p-4 bg-card shadow-t-lg z-20 mt-13 md:mt-0">
      <div className="flex items-center justify-between gap-4">
        <CartHeader />
        <SearchHeader />
        <Heart className={"icon-nav"} />
        <User2 className={"icon-nav"} />
      </div>
    </header>
  );
};

export default HeaderMobile;
