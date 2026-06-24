import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Pagination.css";

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** 1-based current page. */
  page: number;
  /** Total number of pages. */
  pageCount: number;
  /** How many pages to show around the current page. */
  siblingCount?: number;
  onChange?: (page: number) => void;
}

const DOTS = "…";

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function getPages(page: number, pageCount: number, siblingCount: number): (number | string)[] {
  const totalShown = siblingCount * 2 + 5;
  if (totalShown >= pageCount) return range(1, pageCount);

  const left = Math.max(page - siblingCount, 1);
  const right = Math.min(page + siblingCount, pageCount);
  const showLeftDots = left > 2;
  const showRightDots = right < pageCount - 1;

  if (!showLeftDots && showRightDots) {
    return [...range(1, 3 + siblingCount * 2), DOTS, pageCount];
  }
  if (showLeftDots && !showRightDots) {
    return [1, DOTS, ...range(pageCount - (2 + siblingCount * 2), pageCount)];
  }
  return [1, DOTS, ...range(left, right), DOTS, pageCount];
}

/** Pagination — page navigation control. */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  ({ page, pageCount, siblingCount = 1, onChange, className = "", ...rest }, ref) => {
    const pages = getPages(page, pageCount, siblingCount);
    const go = (p: number) => {
      if (p >= 1 && p <= pageCount && p !== page) onChange?.(p);
    };
    return (
      <nav
        ref={ref}
        aria-label="Pagination"
        className={`arc-pagination ${className}`.trim()}
        {...rest}
      >
        <button
          type="button"
          className="arc-pagination__btn"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => go(page - 1)}
        >
          ‹
        </button>
        {pages.map((p, i) =>
          typeof p === "number" ? (
            <button
              key={i}
              type="button"
              className={`arc-pagination__btn ${p === page ? "arc-pagination__btn--active" : ""}`.trim()}
              aria-current={p === page ? "page" : undefined}
              onClick={() => go(p)}
            >
              {p}
            </button>
          ) : (
            <span key={i} className="arc-pagination__dots" aria-hidden="true">
              {p}
            </span>
          )
        )}
        <button
          type="button"
          className="arc-pagination__btn"
          aria-label="Next page"
          disabled={page >= pageCount}
          onClick={() => go(page + 1)}
        >
          ›
        </button>
      </nav>
    );
  }
);

Pagination.displayName = "Pagination";
