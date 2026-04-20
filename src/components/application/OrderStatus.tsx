import { TOrderStatus } from "@/lib/types";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, XCircle, CreditCard } from "lucide-react";
import { useTranslations } from "next-intl";

type Props = {
  variant: TOrderStatus;
};

const OrderStatus = ({ variant }: Props) => {
  const t = useTranslations("tables.orders.statuses");
  const getStatusDetails = (status: TOrderStatus) => {
    switch (status) {
      case "DELIVERED":
        return {
          label: t("delivered"),
          icon: <CheckCircle2 size={14} />,
          styles: "bg-emerald-500/15 text-emerald-700",
        };
      case "PENDING":
        return {
          label: t("pending"),
          icon: <Clock size={14} />,
          styles: "bg-yellow-500/10 text-yellow-600",
        };
      case "PAID":
        return {
          label: t("paid"),
          icon: <CreditCard size={14} />,
          styles: "bg-blue-500/15 text-blue-700",
        };
      case "CANCELLED":
        return {
          label: t("cancelled"),
          icon: <XCircle size={14} />,
          styles: "bg-red-500/15 text-red-700",
        };
      default:
        return {
          label: status,
          icon: null,
          styles: "bg-slate-100 text-slate-700",
        };
    }
  };

  const { label, icon, styles } = getStatusDetails(variant);

  return (
    <Badge
      variant="outline"
      className={cn(
        "flex items-center gap-1.5 px-2 py-0.5 font-medium transition-all w-fit",
        styles,
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="capitalize">{label}</span>
    </Badge>
  );
};

export default OrderStatus;
