import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardVariant = "elevated" | "outlined" | "filled";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  /** Media slot rendered above the body (e.g. an <img>). */
  media?: ReactNode;
  /** Header slot (title row). */
  header?: ReactNode;
  /** Footer slot (actions row). */
  footer?: ReactNode;
  /** Adds hover elevation + pointer affordance. */
  interactive?: boolean;
  children?: ReactNode;
}

/** Card — surface container for grouped content. */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    { variant = "elevated", media, header, footer, interactive = false, className = "", children, ...rest },
    ref
  ) => {
    const classes = [
      "arc-card",
      `arc-card--${variant}`,
      interactive ? "arc-card--interactive" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <div ref={ref} className={classes} {...rest}>
        {media && <div className="arc-card__media">{media}</div>}
        {header && <div className="arc-card__header">{header}</div>}
        {children && <div className="arc-card__body">{children}</div>}
        {footer && <div className="arc-card__footer">{footer}</div>}
      </div>
    );
  }
);

Card.displayName = "Card";
