import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { useId } from '../../hooks/useId';
import { clsx } from '../../utils/clsx';
import styles from './Input.module.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Label text displayed above the input */
  label: string;
  /** Hides the label visually while keeping it accessible */
  hideLabel?: boolean;
  /** Helper text displayed below the input */
  helperText?: string;
  /** Error message - when present, puts input in error state */
  error?: string;
  /** Size preset */
  size?: 'sm' | 'md' | 'lg';
  /** Content rendered at the start of the input */
  startAdornment?: ReactNode;
  /** Content rendered at the end of the input */
  endAdornment?: ReactNode;
}

/**
 * An accessible text input with integrated label and error handling.
 *
 * @example
 * ```tsx
 * <Input
 *   label="Email Address"
 *   type="email"
 *   placeholder="you@example.com"
 *   error={errors.email}
 * />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hideLabel = false,
      helperText,
      error,
      size = 'md',
      startAdornment,
      endAdornment,
      className,
      id: providedId,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = useId('input');
    const id = providedId ?? generatedId;
    const helperId = `${id}-helper`;
    const errorId = `${id}-error`;

    const hasError = Boolean(error);

    // Build aria-describedby from helper text, error, and any provided value
    const describedByParts: string[] = [];
    if (ariaDescribedBy) describedByParts.push(ariaDescribedBy);
    if (helperText && !hasError) describedByParts.push(helperId);
    if (hasError) describedByParts.push(errorId);

    const describedBy = describedByParts.length > 0 ? describedByParts.join(' ') : undefined;

    return (
      <div className={clsx(styles.wrapper, className)}>
        <label
          htmlFor={id}
          className={clsx(styles.label, hideLabel && styles.srOnly)}
        >
          {label}
          {props.required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>

        <div
          className={clsx(
            styles.inputWrapper,
            styles[size],
            hasError && styles.error,
            props.disabled && styles.disabled
          )}
        >
          {startAdornment && (
            <span className={styles.adornment} aria-hidden="true">
              {startAdornment}
            </span>
          )}
          <input
            ref={ref}
            id={id}
            aria-invalid={hasError}
            aria-describedby={describedBy}
            className={styles.input}
            {...props}
          />
          {endAdornment && (
            <span className={styles.adornment} aria-hidden="true">
              {endAdornment}
            </span>
          )}
        </div>

        {helperText && !hasError && (
          <p id={helperId} className={styles.helperText}>
            {helperText}
          </p>
        )}

        {hasError && (
          <p id={errorId} className={styles.errorText} role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
