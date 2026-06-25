import React, { useEffect, useRef, useCallback } from 'react';
import clsx from 'clsx';
import { trapFocus, generateId } from '../../utils/a11y';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses: Record<NonNullable<ModalProps['size']>, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);
  const titleId = useRef(generateId('modal-title'));

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!isOpen) return;

    triggerRef.current = document.activeElement;

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEscape);

    let releaseTrap: (() => void) | undefined;
    if (panelRef.current) {
      releaseTrap = trapFocus(panelRef.current);
    }

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleEscape);
      if (releaseTrap) releaseTrap();
      if (triggerRef.current && triggerRef.current instanceof HTMLElement) {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId.current}
    >
      <div
        ref={panelRef}
        className={clsx(
          'w-full mx-4 bg-surface dark:bg-surface-dark rounded-2xl shadow-soft-xl border border-border dark:border-border-dark',
          'animate-scale-in motion-reduce:animate-none',
          sizeClasses[size],
        )}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border dark:border-border-dark">
          <h2
            id={titleId.current}
            className="text-lg font-semibold text-foreground dark:text-foreground-dark"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className={clsx(
              'p-1.5 rounded-lg text-foreground-muted dark:text-foreground-muted-dark',
              'hover:bg-surface-raised dark:hover:bg-surface-raised-dark hover:text-foreground dark:hover:text-foreground-dark',
              'transition-colors duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
            )}
            aria-label="Close dialog"
          >
            <svg
              className="h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
