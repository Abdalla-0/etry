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
import UserDropdown from "./UserDropdown";

const UserActions = async () => {
  const session = await auth();
  const t = await getTranslations("navbar");
  const user = session?.user || null;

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
        <UserDropdown user={user} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserActions;
