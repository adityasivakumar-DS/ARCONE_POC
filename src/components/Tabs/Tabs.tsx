import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Tabs.css";

export interface TabItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export type TabsVariant = "underline" | "pill";

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: TabItem[];
  /** Id of the active tab. */
  activeId: string;
  variant?: TabsVariant;
  onChange?: (id: string) => void;
}

/** Tabs — switch between related views. */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  ({ items, activeId, variant = "underline", onChange, className = "", ...rest }, ref) => {
    return (
      <div
        ref={ref}
        role="tablist"
        className={`arc-tabs arc-tabs--${variant} ${className}`.trim()}
        {...rest}
      >
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              disabled={item.disabled}
              className={`arc-tabs__tab ${active ? "arc-tabs__tab--active" : ""}`.trim()}
              onClick={() => !item.disabled && onChange?.(item.id)}
            >
              {item.icon && <span className="arc-tabs__icon">{item.icon}</span>}
              {item.label}
            </button>
          );
        })}
      </div>
    );
  }
);

Tabs.displayName = "Tabs";
