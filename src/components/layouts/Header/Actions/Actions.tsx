import { auth } from "@/auth";
import { DemoLoginButton } from "@/components/shared/DemoLoginButton";
import LocaleSwitcher from "@/components/shared/Togglers/LocaleSwitcher";
import { ModeToggle } from "@/components/shared/Togglers/ModeToggle";
import { actionGetWishlistCount } from "@/server/wishlist/get";
import MobileMenu from "../MobileMenu";
import CartHeader from "./CartHeader";
import SearchHeader from "./SearchHeader";
import UserActions from "./UserActions";
import WishlistHeader from "./WishlistHeader";

const Actions = async () => {
  const session = await auth();
  const userId = session?.user?.id;
  const wishlistCount = userId ? await actionGetWishlistCount(userId) : 0;
  return (
    <div className="flex items-center gap-4">
      <div className="hidden lg:flex items-center gap-4">
        {/* demo  */}
        <DemoLoginButton className="hidden lg:flex dark:bg-accent/30 dark:border-muted/20" />
        {/* search  */}
        <SearchHeader />
        {/* cart  */}
        <CartHeader />
        {/* wishlist */}
        <WishlistHeader wishlistCount={wishlistCount} />
        {/* user actions  */}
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
