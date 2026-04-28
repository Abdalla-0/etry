"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";

const PriceList = () => {
  const t = useTranslations("shopPage.filter-items");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const selectedPrice = searchParams.get("price") || "";

  const data = [
    { label: `${t("price.under")} $1000`, value: "0-1000" },
    { label: "$1000 - $2000", value: "1000-2000" },
    { label: "$2000 - $3000", value: "2000-3000" },
    { label: "$3000 - $5000", value: "3000-5000" },
    { label: `${t("price.over")} $5000`, value: "5000-10000" },
  ];

  const handlePriceChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("price", value);
      params.set("pageNumber", "1");
    } else {
      params.delete("price");
    }

    startTransition(() => {
      router.push(`?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div className={`grid gap-4 ${isPending ? "opacity-50" : ""}`}>
      <div className="flex justify-between items-center">
        <span className="text-xl">{t("price.title")}</span>
      </div>
      <RadioGroup
        value={selectedPrice}
        onValueChange={handlePriceChange}
        disabled={isPending}
      >
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            <RadioGroupItem id={`price-${index}`} value={item.value} />
            <Label htmlFor={`price-${index}`} className="cursor-pointer">
              {item.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
      {selectedPrice && (
        <Button
          variant={"ghost"}
          onClick={() => handlePriceChange("")}
          className="text-xs underline text-primary w-fit"
          disabled={isPending}
        >
          {t("reset")}
        </Button>
      )}
    </div>
  );
};

export default PriceList;
