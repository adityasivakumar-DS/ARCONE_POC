import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Banner.css";

export type BannerStatus = "info" | "success" | "warning" | "danger";

export interface BannerProps extends HTMLAttributes<HTMLDivElement> {
  /** Severity / intent of the banner. Maps to the Figma "Type" variant. */
  status?: BannerStatus;
  /** Bold leading title. */
  title?: ReactNode;
  /** Supporting description text. */
  children?: ReactNode;
  /** Optional custom leading icon (defaults to a status glyph). */
  icon?: ReactNode;
  /** Render a close affordance and call this when dismissed. */
  onDismiss?: () => void;
  /** Optional trailing actions (e.g. buttons/links). */
  actions?: ReactNode;
}

const DEFAULT_GLYPH: Record<BannerStatus, string> = {
  info: "ℹ",
  success: "✓",
  warning: "!",
  danger: "✕",
};

/** Banner / Alert — inline contextual feedback. */
export const Banner = forwardRef<HTMLDivElement, BannerProps>(
  (
    { status = "info", title, children, icon, onDismiss, actions, className = "", ...rest },
    ref
  ) => {
    return (
      <div
        ref={ref}
        role={status === "danger" || status === "warning" ? "alert" : "status"}
        className={`arc-banner arc-banner--${status} ${className}`.trim()}
        {...rest}
      >
        <span className="arc-banner__icon" aria-hidden="true">
          {icon ?? DEFAULT_GLYPH[status]}
        </span>
        <div className="arc-banner__content">
          {title && <div className="arc-banner__title">{title}</div>}
          {children && <div className="arc-banner__body">{children}</div>}
          {actions && <div className="arc-banner__actions">{actions}</div>}
        </div>
        {onDismiss && (
          <button
            type="button"
            className="arc-banner__close"
            aria-label="Dismiss"
            onClick={onDismiss}
          >
            ✕
          </button>
        )}
      </div>
    );
  }
);

Banner.displayName = "Banner";
