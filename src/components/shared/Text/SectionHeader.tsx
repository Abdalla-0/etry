import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  title: string;
  tag?: "h1" | "h2" | "h3";
  subtitle?: string;
  description?: string;
  action?: boolean;
  actionLink?: string;
  className?: string;
  containerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  descriptionClassName?: string;
};
const SectionHeader = ({
  title,
  tag = "h2",
  subtitle,
  description,
  action,
  actionLink,
  className,
  containerClassName,
  titleClassName,
  subtitleClassName,
  descriptionClassName,
}: Props) => {
  const t = useTranslations("shared.actions");
  const Heading = tag;
  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6 mb-10",
        className,
      )}
    >
      <div className={cn("grid gap-4", containerClassName)}>
        <div className="grid gap-2">
          <Heading className={cn("heading-style", titleClassName)}>
            {title}
          </Heading>
          {subtitle && (
            <p className={cn("text-2xl md:text-3xl h3", subtitleClassName)}>
              {subtitle}
            </p>
          )}
        </div>
        {description && (
          <p className={cn("text-xl", descriptionClassName)}>{description}</p>
        )}
      </div>
      {action && (
        <Button
          variant={"outline"}
          size={"lg"}
          className="text-primary w-fit"
          asChild
        >
          <Link href={actionLink as string}>
            {t("more")}
            <ChevronRight className="ar:rotate-180" />
          </Link>
        </Button>
      )}
    </div>
  );
};

export default SectionHeader;
