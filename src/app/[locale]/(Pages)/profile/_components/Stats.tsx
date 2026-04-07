import { Ttranslations } from "@/lib/types";
import { Heart, Package, ShoppingBag } from "lucide-react";

const Stats = ({ t }: { t: Ttranslations }) => {
  const stats = [
    {
      id: 1,
      value: 3,
      label: t("overview.stats.totalOrders"),
      icon: <Package size={32} className="text-primary" />,
    },
    {
      id: 2,
      value: 0,
      label: t("overview.stats.wishlistItems"),
      icon: <Heart size={32} className="text-primary" />,
    },
    {
      id: 3,
      value: 0,
      label: t("overview.stats.activeOrders"),
      icon: <ShoppingBag size={32} className="text-primary" />,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="border border-primary border-dashed rounded-2xl bg-card p-5 transition-all hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="grid gap-1">
              <span className="text-2xl font-bold text-primary">
                {stat.value}
              </span>
              <span className="text-muted-foreground text-sm">
                {stat.label}
              </span>
            </div>
            <span>{stat.icon}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stats;
