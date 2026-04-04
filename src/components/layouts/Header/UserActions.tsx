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
import { Session } from "next-auth";
import { useTranslations } from "next-intl";

type Props = {
  user: Session["user"];
};
const UserActions = ({ user }: Props) => {
  const t = useTranslations("shared.pages");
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
              <Link href={Routes.LOGIN} className="w-full ar:text-end">
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href={Routes.REGISTER} className="w-full ar:text-end">
                Orders
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <button
                className="w-full text-start ar:text-end cursor-pointer"
                onClick={actionLogout}
              >
                Logout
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
