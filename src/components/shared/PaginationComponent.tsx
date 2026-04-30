"use client";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";
type Props = {
  pagesCount: number[];
  pageNumber: number;
  varient?: "page" | "table";
  className?: string;
};
const PaginationComponent = ({
  pagesCount,
  pageNumber,
  className,
  varient = "page",
}: Props) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const createPageURL = (pageNumberValue: number | string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("pageNumber", pageNumberValue.toString());
    return `${pathname}?${params.toString()}`;
  };

  return (
    <Pagination
      className={cn(
        isPending
          ? "opacity-50 pointer-events-none transition-opacity"
          : "transition-opacity",
        className,
      )}
    >
      <PaginationContent>
        <PaginationItem>
          {pageNumber <= 1 ? (
            <span className="pointer-events-none opacity-50 cursor-not-allowed">
              <PaginationPrevious />
            </span>
          ) : (
            <Link
              href={createPageURL(pageNumber - 1)}
              onClick={() => startTransition(() => {})}
            >
              <PaginationPrevious />
            </Link>
          )}
        </PaginationItem>

        {varient === "page" &&
          pagesCount.map((page) => (
            <PaginationItem key={page}>
              <Link
                href={createPageURL(page)}
                onClick={() => startTransition(() => {})}
              >
                <PaginationLink isActive={page === pageNumber}>
                  {page}
                </PaginationLink>
              </Link>
            </PaginationItem>
          ))}
        {pagesCount.length > 5 && pageNumber < pagesCount.length - 2 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        <PaginationItem>
          {pageNumber >= pagesCount.length ? (
            <span className="pointer-events-none opacity-50 cursor-not-allowed">
              <PaginationNext />
            </span>
          ) : (
            <Link
              href={createPageURL(pageNumber + 1)}
              onClick={() => startTransition(() => {})}
            >
              <PaginationNext />
            </Link>
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default PaginationComponent;
