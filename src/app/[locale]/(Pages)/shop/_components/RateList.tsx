import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Star } from "lucide-react";
import { useTranslations } from "next-intl";

const RateList = () => {
  const t = useTranslations("shopPage.filter-items.rate");
  const data = ["4", "3", "2", "1"];

  return (
    <div className="grid gap-4">
      <span className="text-xl">{t("title")}</span>
      <RadioGroup defaultValue="">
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
              <span className="text-sm ms-1">{t("up")}</span>
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default RateList;
