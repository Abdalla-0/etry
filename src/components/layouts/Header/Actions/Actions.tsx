import LocaleSwitcher from "@/components/shared/Togglers/LocaleSwitcher";
import { ModeToggle } from "@/components/shared/Togglers/ModeToggle";
import { Phone } from "lucide-react";
import MobileMenu from "../MobileMenu";
import CartHeader from "./CartHeader";
import SearchHeader from "./SearchHeader";
import UserActions from "./UserActions";
import WishlistHeader from "./WishlistHeader";

const Actions = async () => {

  return (
    <div className="flex items-center gap-4">
      <div className="hidden sm:flex items-center gap-4">
        <div className="hidden xl:flex items-center gap-1">
          <span>201118125994+</span>
          <Phone className="icon-nav" />
        </div>
        <SearchHeader />
        <CartHeader />
        <WishlistHeader />
        <UserActions />
      </div>
      <div className="flex items-center gap-4">
        <LocaleSwitcher />
        <ModeToggle />
        <MobileMenu />
      </div>
    </div>
  );
};

export default Actions;
