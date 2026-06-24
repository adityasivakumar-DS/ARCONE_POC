import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Scrollbar.css";

export type ScrollAxis = "vertical" | "horizontal" | "both";

export interface ScrollbarProps extends HTMLAttributes<HTMLDivElement> {
  /** Scroll direction(s) enabled. */
  axis?: ScrollAxis;
  /** Max height of the scroll viewport (vertical scrolling). */
  maxHeight?: number | string;
  /** Thinner track/thumb styling. */
  thin?: boolean;
  children?: ReactNode;
}

/** Scrollbar — styled scroll container with a custom-themed scrollbar. */
export const Scrollbar = forwardRef<HTMLDivElement, ScrollbarProps>(
  ({ axis = "vertical", maxHeight, thin = false, className = "", style, children, ...rest }, ref) => {
    const classes = [
      "arc-scrollbar",
      `arc-scrollbar--${axis}`,
      thin ? "arc-scrollbar--thin" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <div
        ref={ref}
        className={classes}
        style={{ maxHeight, ...style }}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

Scrollbar.displayName = "Scrollbar";
