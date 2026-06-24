import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./ProgressBar.css";

export type ProgressSize = "sm" | "md" | "lg";
export type ProgressStatus = "default" | "success" | "warning" | "danger";

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Current value (0–max). Omit for an indeterminate bar. */
  value?: number;
  max?: number;
  size?: ProgressSize;
  status?: ProgressStatus;
  /** Show the numeric percentage label. */
  showLabel?: boolean;
}

/** Progress Bar — determinate or indeterminate progress indicator. */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ value, max = 100, size = "md", status = "default", showLabel = false, className = "", ...rest }, ref) => {
    const indeterminate = value === undefined;
    const pct = indeterminate ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
    const classes = [
      "arc-progress",
      `arc-progress--${size}`,
      `arc-progress--${status}`,
      indeterminate ? "arc-progress--indeterminate" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <div className="arc-progress__wrap">
        <div
          ref={ref}
          className={classes}
          role="progressbar"
          aria-valuemin={indeterminate ? undefined : 0}
          aria-valuemax={indeterminate ? undefined : max}
          aria-valuenow={indeterminate ? undefined : value}
          {...rest}
        >
          <div
            className="arc-progress__fill"
            style={indeterminate ? undefined : { width: `${pct}%` }}
          />
        </div>
        {showLabel && !indeterminate && (
          <span className="arc-progress__label">{Math.round(pct)}%</span>
        )}
      </div>
    );
  }
);

ProgressBar.displayName = "ProgressBar";
