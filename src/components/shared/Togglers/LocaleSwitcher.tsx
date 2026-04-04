"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { Languages } from "@/constants/enums";
import { useLocale } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams().toString();
  const [isPending, startTransition] = useTransition();

  const switchLocale = (newLocale: string) => {
    if (newLocale !== locale) {
      startTransition(() => {
        router.replace(
          searchParams ? `${pathname}?${searchParams}` : `${pathname}`,
          { locale: newLocale },
        );
      });

      router.refresh();
    }
  };

  return (
    <div>
      <Select value={locale} onValueChange={(value) => switchLocale(value)}>
        <SelectTrigger className="dark:border-white/10">
          <SelectValue placeholder={locale} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem disabled={isPending} value={Languages.ENGLISH}>
            EN
          </SelectItem>
          <SelectItem disabled={isPending} value={Languages.ARABIC}>
            AR
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
