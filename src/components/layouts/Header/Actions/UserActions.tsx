import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { actionLogout } from "@/server/auth";
import { User2 } from "lucide-react";
import { getTranslations } from "next-intl/server";

const UserActions = async () => {
  const session = await auth();
  const t = await getTranslations("navbar");
  const user = session?.user;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="text-foreground dark:border-white/10"
        >
          <User2 className={"icon-nav"} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {user ? (
          <>
            <DropdownMenuItem>
              <Link href={Routes.PROFILE} className="w-full ar:text-end">
                {t("profile")}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={Routes.PROFILE_ORDERS} className="w-full ar:text-end">
                {t("orders")}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <button
                className="w-full text-start ar:text-end cursor-pointer"
                onClick={actionLogout}
              >
                {t("logout")}
              </button>
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuItem>
              <Link href={Routes.LOGIN} className="w-full ar:text-end">
                {t("login")}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={Routes.REGISTER} className="w-full ar:text-end">
                {t("register")}
              </Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserActions;
