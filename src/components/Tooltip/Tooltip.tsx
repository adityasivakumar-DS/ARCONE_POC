import { useState } from "react";
import type { ReactNode } from "react";
import "./Tooltip.css";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  /** Content shown inside the tooltip bubble. */
  content: ReactNode;
  placement?: TooltipPlacement;
  /** The trigger element the tooltip describes. */
  children: ReactNode;
}

/** Tooltip — contextual hint shown on hover/focus. */
export function Tooltip({ content, placement = "top", children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  return (
    <span
      className="arc-tooltip"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <span
        role="tooltip"
        className={`arc-tooltip__bubble arc-tooltip__bubble--${placement} ${
          open ? "arc-tooltip__bubble--open" : ""
        }`.trim()}
      >
        {content}
      </span>
    </span>
  );
}
