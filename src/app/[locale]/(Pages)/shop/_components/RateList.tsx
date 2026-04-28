"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useRouter } from "@/i18n/navigation";
import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";

const RateList = () => {
  const t = useTranslations("shopPage.filter-items");
  const data = ["4", "3", "2", "1"];
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const selectedRate = searchParams.get("rating") || "";

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("rating", value);
      params.set("pageNumber", "1");
    } else {
      params.delete("rating");
    }
    startTransition(() => {
      router.push(`?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div className={`grid gap-4 ${isPending ? "opacity-50" : ""}`}>
      <span className="text-xl">{t("rate.title")}</span>
      <RadioGroup
        value={selectedRate}
        onValueChange={handleChange}
        disabled={isPending}
      >
        {data.map((item) => (
          <div key={item} className="flex items-center gap-3">
            <RadioGroupItem id={item} value={item} />
            <Label
              htmlFor={item}
              className="flex items-center gap-1 cursor-pointer"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Number(item)
                      ? "fill-primary text-primary"
                      : "text-muted"
                  }
                />
              ))}
              <span className="text-sm ms-1">{t("rate.up")}</span>
            </Label>
          </div>
        ))}
      </RadioGroup>
      {selectedRate && (
        <Button
          variant={"ghost"}
          onClick={() => handleChange("")}
          className="text-xs underline text-primary w-fit"
          disabled={isPending}
        >
          {t("reset")}
        </Button>
      )}
    </div>
  );
};

export default RateList;
