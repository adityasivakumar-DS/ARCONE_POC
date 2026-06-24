import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Breadcrumbs.css";

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
  /** Marks the current page (rendered non-interactive). */
  current?: boolean;
}

export interface BreadcrumbsProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  /** Separator between items. Defaults to a chevron. */
  separator?: ReactNode;
}

/** Breadcrumbs — hierarchical navigation trail. */
export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(
  ({ items, separator = "/", className = "", ...rest }, ref) => {
    return (
      <nav
        ref={ref}
        aria-label="Breadcrumb"
        className={`arc-breadcrumbs ${className}`.trim()}
        {...rest}
      >
        <ol className="arc-breadcrumbs__list">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            const current = item.current ?? isLast;
            return (
              <li key={i} className="arc-breadcrumbs__item">
                {current || !item.href ? (
                  <span
                    className="arc-breadcrumbs__current"
                    aria-current={current ? "page" : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  <a className="arc-breadcrumbs__link" href={item.href}>
                    {item.label}
                  </a>
                )}
                {!isLast && (
                  <span className="arc-breadcrumbs__sep" aria-hidden="true">
                    {separator}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumbs.displayName = "Breadcrumbs";
