"use client";
import { Button } from "@/components/ui/button";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { cn } from "@/lib/utils";
import { ListFilter, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
const Sidebar = ({ children }: { children: React.ReactNode }) => {
  const t = useTranslations("shopPage");
  const [isOpen, setIsOpen] = useState(false);
  const sidebarToggler = () => setIsOpen(false);
  const sidebarRef = useOutsideClick<HTMLDivElement>(sidebarToggler);
  return (
    <div>
      <Button
        variant={"ghost"}
        className="md:hidden text-primary w-fit"
        onClick={() => setIsOpen(true)}
      >
        <ListFilter />
        <span>{t("filter-items.filter-btn")}</span>
      </Button>
      <div
        className={cn(
          "w-60 h-full border-e border-style py-6 overflow-auto",
          "max-md:fixed max-md:top-0 max-md:start-0 max-md:bg-background max-md:transition-all max-md:duration-300 max-md:z-20 max-md:ps-6",
          isOpen
            ? "max-md:translate-x-0"
            : "max-md:-translate-x-full max-md:ar:translate-x-full",
        )}
      >
        <button
          className="md:hidden text-foreground hover:text-primary/80 transition-all cursor-pointer flex pe-4 mb-4 ms-auto"
          onClick={sidebarToggler}
        >
          <X />
        </button>
        <div className="grid gap-10" ref={sidebarRef}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
