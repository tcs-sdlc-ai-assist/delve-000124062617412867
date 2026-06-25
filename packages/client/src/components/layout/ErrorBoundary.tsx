import React from 'react';
import clsx from 'clsx';

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('[ErrorBoundary] Uncaught error:', error);
    console.error('[ErrorBoundary] Component stack:', errorInfo.componentStack);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.fallback) {
      return this.props.fallback;
    }

    const isDev = import.meta.env.DEV;

    return (
      <div className="min-h-screen flex items-center justify-center bg-background dark:bg-background-dark px-4">
        <div
          className={clsx(
            'w-full max-w-md p-8 rounded-2xl text-center',
            'bg-surface dark:bg-surface-dark',
            'border border-border dark:border-border-dark',
            'shadow-soft-lg',
          )}
          role="alert"
        >
          {/* Error icon */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-error-light dark:bg-error-dark/30">
            <svg
              className="h-8 w-8 text-error-foreground dark:text-error"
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
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          <h2 className="text-xl font-bold text-foreground dark:text-foreground-dark mb-2">
            Something went wrong
          </h2>

          <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark mb-6">
            An unexpected error occurred. Please try again.
          </p>

          {isDev && this.state.error && (
            <div
              className={clsx(
                'mb-6 p-4 rounded-xl text-left',
                'bg-error-light/50 dark:bg-error-dark/20',
                'border border-error/20 dark:border-error/30',
              )}
            >
              <p className="text-xs font-mono text-error-foreground dark:text-error break-all">
                {this.state.error.message}
              </p>
              {this.state.error.stack && (
                <pre className="mt-2 text-xs font-mono text-foreground-muted dark:text-foreground-muted-dark overflow-x-auto max-h-40 whitespace-pre-wrap break-all">
                  {this.state.error.stack}
                </pre>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={this.handleReset}
            className={clsx(
              'inline-flex items-center justify-center px-6 py-2.5 rounded-xl text-sm font-medium',
              'bg-gradient-to-br from-primary-600 to-secondary-500 text-white',
              'shadow-lg hover:shadow-xl hover:-translate-y-0.5',
              'transition-all duration-200 ease-out',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
              'motion-reduce:transition-none motion-reduce:transform-none',
            )}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
