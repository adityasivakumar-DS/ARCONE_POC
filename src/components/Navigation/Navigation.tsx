import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Navigation.css";

export interface NavItem {
  id: string;
  label: ReactNode;
  href?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export type NavOrientation = "horizontal" | "vertical";

export interface NavigationProps extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  items: NavItem[];
  /** Id of the active item. */
  activeId?: string;
  orientation?: NavOrientation;
  /** Optional brand/logo slot (rendered first). */
  brand?: ReactNode;
  onSelect?: (id: string) => void;
}

/** Navigation — primary app navigation bar / rail. */
export const Navigation = forwardRef<HTMLElement, NavigationProps>(
  ({ items, activeId, orientation = "horizontal", brand, onSelect, className = "", ...rest }, ref) => {
    return (
      <nav
        ref={ref}
        className={`arc-nav arc-nav--${orientation} ${className}`.trim()}
        {...rest}
      >
        {brand && <div className="arc-nav__brand">{brand}</div>}
        <ul className="arc-nav__list">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <li key={item.id} className="arc-nav__item">
                <a
                  href={item.href ?? "#"}
                  className={[
                    "arc-nav__link",
                    active ? "arc-nav__link--active" : "",
                    item.disabled ? "arc-nav__link--disabled" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-current={active ? "page" : undefined}
                  aria-disabled={item.disabled || undefined}
                  onClick={(e) => {
                    if (item.disabled) {
                      e.preventDefault();
                      return;
                    }
                    if (onSelect) {
                      e.preventDefault();
                      onSelect(item.id);
                    }
                  }}
                >
                  {item.icon && <span className="arc-nav__icon">{item.icon}</span>}
                  <span className="arc-nav__label">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }
);

Navigation.displayName = "Navigation";
