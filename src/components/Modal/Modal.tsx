import {
  forwardRef,
  useEffect,
  useCallback,
  type ReactNode,
  type HTMLAttributes,
} from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useId } from '../../hooks/useId';
import { clsx } from './../../utils/clsx';
import styles from './Modal.module.css';

export interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  /** Controls modal visibility */
  open: boolean;
  /** Called when the modal requests to close */
  onClose: () => void;
  /** Modal title - required for accessibility */
  title: string;
  /** Optional description text */
  description?: string;
  /** Hides the title visually while keeping it accessible */
  hideTitle?: boolean;
  /** Size preset */
  size?: 'sm' | 'md' | 'lg' | 'fullscreen';
  /** Disables closing via Escape key */
  disableEscapeClose?: boolean;
  /** Disables closing via backdrop click */
  disableBackdropClose?: boolean;
  /** Footer content (typically action buttons) */
  footer?: ReactNode;
  /** The modal content */
  children: ReactNode;
}

/**
 * An accessible modal dialog with focus trapping and scroll lock.
 *
 * @example
 * ```tsx
 * <Modal
 *   open={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Confirm Action"
 *   footer={
 *     <>
 *       <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
 *       <Button variant="primary" onClick={handleConfirm}>Confirm</Button>
 *     </>
 *   }
 * >
 *   <p>Are you sure you want to proceed?</p>
 * </Modal>
 * ```
 */
export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      open,
      onClose,
      title,
      description,
      hideTitle = false,
      size = 'md',
      disableEscapeClose = false,
      disableBackdropClose = false,
      footer,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const titleId = useId('modal-title');
    const descriptionId = useId('modal-desc');
    const focusTrapRef = useFocusTrap<HTMLDivElement>({ enabled: open });

    // Handle Escape key
    const handleKeyDown = useCallback(
      (event: KeyboardEvent) => {
        if (event.key === 'Escape' && !disableEscapeClose) {
          event.preventDefault();
          onClose();
        }
      },
      [onClose, disableEscapeClose]
    );

    // Lock body scroll when modal is open
    useEffect(() => {
      if (!open) return;

      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      document.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, [open, handleKeyDown]);

    // Handle backdrop click
    const handleBackdropClick = useCallback(
      (event: React.MouseEvent) => {
        if (event.target === event.currentTarget && !disableBackdropClose) {
          onClose();
        }
      },
      [onClose, disableBackdropClose]
    );

    if (!open) return null;

    const modal = (
      <div
        className={styles.backdrop}
        onClick={handleBackdropClick}
        aria-hidden="true"
      >
        <div
          ref={(node) => {
            // Merge refs
            (focusTrapRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref) {
              ref.current = node;
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descriptionId : undefined}
          className={clsx(styles.modal, styles[size], className)}
          onClick={(e) => e.stopPropagation()}
          {...props}
        >
          <header className={styles.header}>
            <h2
              id={titleId}
              className={clsx(styles.title, hideTitle && styles.srOnly)}
            >
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className={styles.closeButton}
              aria-label="Close modal"
            >
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                aria-hidden="true"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </header>

          {description && (
            <p id={descriptionId} className={styles.description}>
              {description}
            </p>
          )}

          <div className={styles.content}>{children}</div>

          {footer && <footer className={styles.footer}>{footer}</footer>}
        </div>
      </div>
    );

    return createPortal(modal, document.body);
  }
);

Modal.displayName = 'Modal';
