import { TOrderStatus } from "@/lib/types";
import { CheckCircle2, Clock, CreditCard, XCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "./StatusBadge";

type Props = {
  variant: TOrderStatus;
  isLoading?: boolean;
};

const OrderStatus = ({ variant, isLoading }: Props) => {
  const t = useTranslations("tables.orders.statuses");
  const map = {
    DELIVERED: {
      label: t("delivered"),
      icon: <CheckCircle2 size={14} />,
      isLoading,
      className: "bg-emerald-500/10 text-emerald-500",
    },
    PROCESSING: {
      label: t("processing"),
      icon: <Clock size={14} />,
      isLoading,
      className: "bg-yellow-500/10 text-yellow-600",
    },
    SHIPPED: {
      label: t("shipped"),
      icon: <Clock size={14} />,
      isLoading,
      className: "bg-yellow-500/10 text-yellow-600",
    },
    PENDING: {
      label: t("pending"),
      icon: <Clock size={14} />,
      isLoading,
      className: "bg-yellow-500/10 text-yellow-600",
    },
    PAID: {
      label: t("paid"),
      icon: <CreditCard size={14} />,
      isLoading,
      className: "bg-blue-500/15 text-blue-500",
    },
    UNPAID: {
      label: t("unpaid"),
      icon: <CreditCard size={14} />,
      isLoading,
      className: "bg-red-500/10 text-red-500",
    },
    CANCELLED: {
      label: t("cancelled"),
      icon: <XCircle size={14} />,
      isLoading,
      className: "bg-red-500/10 text-red-500",
    },
  };

  return <StatusBadge {...map[variant]} />;
};

export default OrderStatus;
