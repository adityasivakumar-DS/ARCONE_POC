import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export type ChipVariant = "filled" | "outlined";
export type ChipSize = "sm" | "md";

export interface ChipProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ChipVariant;
  size?: ChipSize;
  /** Selected/active state. */
  selected?: boolean;
  /** Disabled state. */
  disabled?: boolean;
  /** Leading icon or avatar. */
  leadingIcon?: ReactNode;
  /** Show a remove affordance and call this when clicked. */
  onRemove?: () => void;
  children?: ReactNode;
}

/** Chip — compact entity for filters, tags and selections. */
export const Chip = forwardRef<HTMLDivElement, ChipProps>(
  (
    { variant = "filled", size = "md", selected = false, disabled = false, leadingIcon, onRemove, className = "", children, ...rest },
    ref
  ) => {
    const classes = [
      "arc-chip",
      `arc-chip--${variant}`,
      `arc-chip--${size}`,
      selected ? "arc-chip--selected" : "",
      disabled ? "arc-chip--disabled" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <div ref={ref} className={classes} aria-disabled={disabled || undefined} {...rest}>
        {leadingIcon && <span className="arc-chip__icon">{leadingIcon}</span>}
        <span className="arc-chip__label">{children}</span>
        {onRemove && (
          <button
            type="button"
            className="arc-chip__remove"
            aria-label="Remove"
            disabled={disabled}
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
          >
            ✕
          </button>
        )}
      </div>
    );
  }
);

Chip.displayName = "Chip";
