"use client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useRouter } from "@/i18n/navigation";
import { TCategory } from "@/lib/types";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";

type Props = {
  categories: TCategory[];
};

const CategoriesList = ({ categories }: Props) => {
  const t = useTranslations("shopPage.filter-items");
  const router = useRouter();
  const searchParams = useSearchParams();

  const selected = searchParams.get("category");
  const [isPending, startTransition] = useTransition();

  const handleChange = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (slug) {
      params.set("category", slug);
      params.set("pageNumber", "1");
    } else {
      params.delete("category");
    }
    startTransition(() => {
      router.push(`?${params.toString()}`);
    });
  };

  return (
    <div className={`grid gap-4 ${isPending ? "opacity-50" : ""}`}>
      <span className="text-xl">{t("categories.title")}</span>
      <RadioGroup
        value={selected ?? ""}
        onValueChange={handleChange}
        disabled={isPending}
      >
        <div className="flex items-center gap-3">
          <RadioGroupItem id="all" value="" />
          <Label htmlFor="all" className="cursor-pointer font-bold">
            {t("all")}
          </Label>
        </div>
        {categories &&
          categories.map((item) => (
            <div key={item.slug} className="flex items-center gap-3">
              <RadioGroupItem id={item.slug} value={item.slug} />
              <Label htmlFor={item.slug} className="cursor-pointer">
                {item.translations[0].title}
              </Label>
            </div>
          ))}
      </RadioGroup>
      {selected && (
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

export default CategoriesList;
