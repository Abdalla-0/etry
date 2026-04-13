"use client";
import { ChartNoAxesGantt } from "lucide-react";
import { useState } from "react";
import SideMenu from "./SideMenu";

const MobileMenu = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
        <ChartNoAxesGantt
          className={
            "size-8 cursor-pointer transition-colors hover:text-primary dark:text-primary dark:hover:text-primary/80"
          }
        />
      </button>
      <SideMenu
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </div>
  );
};

export default MobileMenu;
