import React from 'react';
import clsx from 'clsx';
import { LoadingSpinner } from './LoadingSpinner';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-gradient-to-br from-primary-600 to-secondary-500 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-surface/80 dark:bg-surface-dark/80 backdrop-blur border border-border dark:border-border-dark text-foreground dark:text-foreground-dark hover:bg-surface-raised dark:hover:bg-surface-raised-dark',
  ghost:
    'text-foreground dark:text-foreground-dark hover:bg-surface-raised dark:hover:bg-surface-raised-dark',
};

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-7 py-3 text-base rounded-xl gap-2.5',
};

const spinnerSizes: Record<NonNullable<ButtonProps['size']>, 'sm' | 'md' | 'lg'> = {
  sm: 'sm',
  md: 'sm',
  lg: 'md',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  children,
  onClick,
  type = 'button',
  className,
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={clsx(
        'inline-flex items-center justify-center font-medium transition-all duration-200 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
        'motion-reduce:transition-none motion-reduce:transform-none',
        variantClasses[variant],
        sizeClasses[size],
        isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className,
      )}
    >
      {loading && (
        <LoadingSpinner
          size={spinnerSizes[size]}
          className={variant === 'primary' ? 'text-white' : undefined}
        />
      )}
      {children}
    </button>
  );
};

export default Button;
