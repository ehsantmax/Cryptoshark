import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const itemStyle =
  "bg-(--button-secondary-bg) hover:bg-(--button-secondary-hover) text-(--button-secondary-text)";

const pageCreator = (totalPage = 10, currentPage) => {
  const allPage = Array.from({ length: totalPage }).map((_, index) => ({
    id: index + 1,
    label: index + 1,
    isActive: Number(currentPage) == index + 1,
  }));

  const targetPages = allPage.slice(
    Number(currentPage) - 1,
    Number(currentPage) + 2,
  );
  return targetPages;
};

export function PaginationElement({ pages, currentPage }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const changePage = (page) => {
    const params = new URLSearchParams(searchParams.toString());

    if (Number(page) <= pages) {
      params.set("page", page < 1 ? "10" : page);
      router.push(`/?${params.toString()}`);
      return;
    }

    params.set("page", "1");
    router.push(`/?${params.toString()}`);
  };

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            className={itemStyle}
            onClick={() => changePage((Number(currentPage) - 1).toString())}
          />
        </PaginationItem>
        {pageCreator(pages, currentPage ?? 1).map((page) => (
          <PaginationItem
            key={page.id}
            onClick={() => changePage(String(page.label))}
          >
            <PaginationLink
              className={
                page.isActive
                  ? itemStyle + " bg-(--button-secondary-active)"
                  : itemStyle
              }
              isActive={page.isActive}
            >
              {page.label}
            </PaginationLink>
          </PaginationItem>
        ))}
        {Number(currentPage) + 2 < pages && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}
        <PaginationItem>
          <PaginationNext
            className={itemStyle}
            onClick={(e) => changePage((Number(currentPage) + 1).toString())}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
