import React, { useState } from 'react';
import clsx from 'clsx';
import { Button } from '../shared/Button';
import { useAuthStore } from '../../state/authStore';

interface LoginPageProps {
  onNavigateRegister: () => void;
  onLoginSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onNavigateRegister,
  onLoginSuccess,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim()) {
      setError('Username is required');
      return;
    }
    if (!password) {
      setError('Password is required');
      return;
    }

    try {
      await login(username.trim(), password);
      onLoginSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-background dark:bg-background-dark">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <h1
            className={clsx(
              'text-3xl font-extrabold tracking-tight mb-2',
              'bg-gradient-to-br from-primary-500 to-secondary-500 bg-clip-text text-transparent',
            )}
          >
            Welcome Back
          </h1>
          <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
            Sign in to track your runs and compete on the leaderboard.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl bg-surface dark:bg-surface-dark border border-border dark:border-border-dark p-6 shadow-soft-lg"
        >
          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-4 px-4 py-3 rounded-xl text-sm font-medium bg-error-light dark:bg-error-dark/20 text-error-foreground dark:text-red-300 border border-error/30"
            >
              {error}
            </div>
          )}

          {/* Username */}
          <div className="mb-4">
            <label
              htmlFor="login-username"
              className="block text-sm font-medium text-foreground dark:text-foreground-dark mb-1.5"
            >
              Username
            </label>
            <input
              id="login-username"
              type="text"
              value={username}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
              autoComplete="username"
              aria-required="true"
              aria-invalid={error && !username.trim() ? 'true' : undefined}
              className={clsx(
                'w-full px-4 py-2.5 rounded-xl text-sm',
                'bg-background dark:bg-background-dark',
                'border border-border dark:border-border-dark',
                'text-foreground dark:text-foreground-dark',
                'placeholder:text-foreground-muted dark:placeholder:text-foreground-muted-dark',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                'transition-all duration-200 ease-out motion-reduce:transition-none',
              )}
              placeholder="Enter your username"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label
              htmlFor="login-password"
              className="block text-sm font-medium text-foreground dark:text-foreground-dark mb-1.5"
            >
              Password
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              autoComplete="current-password"
              aria-required="true"
              aria-invalid={error && !password ? 'true' : undefined}
              className={clsx(
                'w-full px-4 py-2.5 rounded-xl text-sm',
                'bg-background dark:bg-background-dark',
                'border border-border dark:border-border-dark',
                'text-foreground dark:text-foreground-dark',
                'placeholder:text-foreground-muted dark:placeholder:text-foreground-muted-dark',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                'transition-all duration-200 ease-out motion-reduce:transition-none',
              )}
              placeholder="Enter your password"
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={isLoading}
            disabled={isLoading}
            className="w-full"
          >
            Sign In
          </Button>

          {/* Demo credentials hint */}
          <div className="mt-4 p-3 rounded-xl bg-info-light dark:bg-info-dark/20 border border-info/30">
            <p className="text-xs text-info-foreground dark:text-blue-300 font-medium">
              Demo: <span className="font-mono">demo</span> /{' '}
              <span className="font-mono">demo123</span>
            </p>
          </div>

          {/* Register link */}
          <p className="mt-6 text-center text-sm text-foreground-muted dark:text-foreground-muted-dark">
            Don&apos;t have an account?{' '}
            <button
              type="button"
              onClick={onNavigateRegister}
              className={clsx(
                'font-medium text-primary-500 hover:text-primary-400',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded',
                'transition-colors duration-150',
              )}
            >
              Sign up
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
