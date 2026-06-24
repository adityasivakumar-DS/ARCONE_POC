import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "outline"
  | "ghost"
  | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button. */
  variant?: ButtonVariant;
  /** Control size. */
  size?: ButtonSize;
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
  /** Show a loading spinner and disable interaction. */
  loading?: boolean;
  /** Icon rendered before the label. */
  leadingIcon?: ReactNode;
  /** Icon rendered after the label. */
  trailingIcon?: ReactNode;
  children?: ReactNode;
}

/** ArcOne primary action control. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth = false,
      loading = false,
      leadingIcon,
      trailingIcon,
      disabled,
      className = "",
      children,
      ...rest
    },
    ref
  ) => {
    const classes = [
      "arc-btn",
      `arc-btn--${variant}`,
      `arc-btn--${size}`,
      fullWidth ? "arc-btn--full" : "",
      loading ? "arc-btn--loading" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...rest}
      >
        {loading && <span className="arc-btn__spinner" aria-hidden="true" />}
        {!loading && leadingIcon && (
          <span className="arc-btn__icon">{leadingIcon}</span>
        )}
        {children && <span className="arc-btn__label">{children}</span>}
        {!loading && trailingIcon && (
          <span className="arc-btn__icon">{trailingIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
