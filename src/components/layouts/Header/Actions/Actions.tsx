import LocaleSwitcher from "@/components/shared/Togglers/LocaleSwitcher";
import { ModeToggle } from "@/components/shared/Togglers/ModeToggle";
import { Phone } from "lucide-react";
import MobileMenu from "../MobileMenu";
import CartHeader from "./CartHeader";
import SearchHeader from "./SearchHeader";
import UserActions from "./UserActions";
import WishlistHeader from "./WishlistHeader";
import { auth } from "@/auth";
import { actionGetWishlistCount } from "@/server/wishlist/get";

const Actions = async ({ contactPhone }: { contactPhone?: string }) => {
  const session = await auth();
  const userId = session?.user?.id;
  const wishlistCount = userId ? await actionGetWishlistCount(userId) : 0;
  return (
    <div className="flex items-center gap-4">
      <div className="hidden sm:flex items-center gap-4">
        <div className="hidden xl:flex items-center gap-1">
          <span>{contactPhone}</span>
          <Phone className="icon-nav" />
        </div>
        <SearchHeader />
        <CartHeader />
        <WishlistHeader wishlistCount={wishlistCount} />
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
