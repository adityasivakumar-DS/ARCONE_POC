import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Divider.css";

export type DividerOrientation = "horizontal" | "vertical";
export type DividerVariant = "solid" | "dashed";

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: DividerOrientation;
  variant?: DividerVariant;
  /** Optional centered label (horizontal only). */
  label?: ReactNode;
}

/** Divider — visual separation between content groups. */
export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = "horizontal", variant = "solid", label, className = "", ...rest }, ref) => {
    const classes = [
      "arc-divider",
      `arc-divider--${orientation}`,
      `arc-divider--${variant}`,
      label ? "arc-divider--labeled" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");
    if (label && orientation === "horizontal") {
      return (
        <div ref={ref} className={classes} role="separator" {...rest}>
          <span className="arc-divider__line" />
          <span className="arc-divider__label">{label}</span>
          <span className="arc-divider__line" />
        </div>
      );
    }
    return (
      <div
        ref={ref}
        className={classes}
        role="separator"
        aria-orientation={orientation}
        {...rest}
      />
    );
  }
);

Divider.displayName = "Divider";
