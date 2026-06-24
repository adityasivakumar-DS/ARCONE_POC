import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./Input.css";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Field label rendered above the control. */
  label?: ReactNode;
  /** Helper text shown below the field. */
  helperText?: ReactNode;
  /** Error message; when set, the field renders in an invalid state. */
  error?: ReactNode;
  /** Control size. */
  inputSize?: InputSize;
  /** Icon rendered inside the field, before the input. */
  leadingIcon?: ReactNode;
  /** Icon rendered inside the field, after the input. */
  trailingIcon?: ReactNode;
}

/** Forms & Input — labelled text field with validation states. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, helperText, error, inputSize = "md", leadingIcon, trailingIcon, id, className = "", disabled, ...rest },
    ref
  ) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const describedBy = error
      ? `${inputId}-error`
      : helperText
      ? `${inputId}-help`
      : undefined;

    return (
      <div className={`arc-field arc-field--${inputSize} ${className}`.trim()}>
        {label && (
          <label className="arc-field__label" htmlFor={inputId}>
            {label}
          </label>
        )}
        <div
          className={[
            "arc-field__control",
            error ? "arc-field__control--error" : "",
            disabled ? "arc-field__control--disabled" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {leadingIcon && <span className="arc-field__icon">{leadingIcon}</span>}
          <input
            ref={ref}
            id={inputId}
            className="arc-field__input"
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            disabled={disabled}
            {...rest}
          />
          {trailingIcon && <span className="arc-field__icon">{trailingIcon}</span>}
        </div>
        {error ? (
          <span id={`${inputId}-error`} className="arc-field__error">
            {error}
          </span>
        ) : (
          helperText && (
            <span id={`${inputId}-help`} className="arc-field__help">
              {helperText}
            </span>
          )
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
