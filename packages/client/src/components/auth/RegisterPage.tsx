import React, { useState } from 'react';
import clsx from 'clsx';
import { Button } from '../shared/Button';
import { useAuthStore } from '../../state/authStore';

interface RegisterPageProps {
  onNavigateLogin: () => void;
  onRegisterSuccess: () => void;
}

interface FormErrors {
  username?: string;
  displayName?: string;
  password?: string;
  confirmPassword?: string;
}

function validate(
  username: string,
  displayName: string,
  password: string,
  confirmPassword: string,
): FormErrors {
  const errors: FormErrors = {};

  if (!username.trim()) {
    errors.username = 'Username is required';
  } else if (username.trim().length < 3) {
    errors.username = 'Username must be at least 3 characters';
  } else if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
    errors.username = 'Username can only contain letters, numbers, and underscores';
  }

  if (!displayName.trim()) {
    errors.displayName = 'Display name is required';
  }

  if (!password) {
    errors.password = 'Password is required';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({
  onNavigateLogin,
  onRegisterSuccess,
}) => {
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);

  const register = useAuthStore((s) => s.register);
  const isLoading = useAuthStore((s) => s.isLoading);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validate(username, displayName, password, confirmPassword);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      await register(username.trim(), displayName.trim(), password);
      onRegisterSuccess();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : 'Registration failed. Please try again.',
      );
    }
  };

  const inputClasses = (hasError: boolean) =>
    clsx(
      'w-full px-4 py-2.5 rounded-xl text-sm',
      'bg-background dark:bg-background-dark',
      'border',
      hasError
        ? 'border-error dark:border-red-500'
        : 'border-border dark:border-border-dark',
      'text-foreground dark:text-foreground-dark',
      'placeholder:text-foreground-muted dark:placeholder:text-foreground-muted-dark',
      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
      'transition-all duration-200 ease-out motion-reduce:transition-none',
    );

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
            Create Account
          </h1>
          <p className="text-sm text-foreground-muted dark:text-foreground-muted-dark">
            Join the dungeon and compete for the top of the leaderboard.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl bg-surface dark:bg-surface-dark border border-border dark:border-border-dark p-6 shadow-soft-lg"
        >
          {/* Server error */}
          {serverError && (
            <div
              role="alert"
              className="mb-4 px-4 py-3 rounded-xl text-sm font-medium bg-error-light dark:bg-error-dark/20 text-error-foreground dark:text-red-300 border border-error/30"
            >
              {serverError}
            </div>
          )}

          {/* Username */}
          <div className="mb-4">
            <label
              htmlFor="register-username"
              className="block text-sm font-medium text-foreground dark:text-foreground-dark mb-1.5"
            >
              Username <span className="text-error-foreground">*</span>
            </label>
            <input
              id="register-username"
              type="text"
              value={username}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setUsername(e.target.value);
                if (errors.username) setErrors((prev) => ({ ...prev, username: undefined }));
              }}
              autoComplete="username"
              aria-required="true"
              aria-invalid={errors.username ? 'true' : undefined}
              aria-describedby={errors.username ? 'register-username-error' : undefined}
              className={inputClasses(!!errors.username)}
              placeholder="Choose a username"
            />
            {errors.username && (
              <p
                id="register-username-error"
                role="alert"
                className="mt-1 text-xs text-error-foreground dark:text-red-400"
              >
                {errors.username}
              </p>
            )}
          </div>

          {/* Display Name */}
          <div className="mb-4">
            <label
              htmlFor="register-displayname"
              className="block text-sm font-medium text-foreground dark:text-foreground-dark mb-1.5"
            >
              Display Name <span className="text-error-foreground">*</span>
            </label>
            <input
              id="register-displayname"
              type="text"
              value={displayName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setDisplayName(e.target.value);
                if (errors.displayName) setErrors((prev) => ({ ...prev, displayName: undefined }));
              }}
              autoComplete="name"
              aria-required="true"
              aria-invalid={errors.displayName ? 'true' : undefined}
              aria-describedby={errors.displayName ? 'register-displayname-error' : undefined}
              className={inputClasses(!!errors.displayName)}
              placeholder="How others will see you"
            />
            {errors.displayName && (
              <p
                id="register-displayname-error"
                role="alert"
                className="mt-1 text-xs text-error-foreground dark:text-red-400"
              >
                {errors.displayName}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              htmlFor="register-password"
              className="block text-sm font-medium text-foreground dark:text-foreground-dark mb-1.5"
            >
              Password <span className="text-error-foreground">*</span>
            </label>
            <input
              id="register-password"
              type="password"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              autoComplete="new-password"
              aria-required="true"
              aria-invalid={errors.password ? 'true' : undefined}
              aria-describedby={errors.password ? 'register-password-error' : undefined}
              className={inputClasses(!!errors.password)}
              placeholder="At least 6 characters"
            />
            {errors.password && (
              <p
                id="register-password-error"
                role="alert"
                className="mt-1 text-xs text-error-foreground dark:text-red-400"
              >
                {errors.password}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label
              htmlFor="register-confirm-password"
              className="block text-sm font-medium text-foreground dark:text-foreground-dark mb-1.5"
            >
              Confirm Password <span className="text-error-foreground">*</span>
            </label>
            <input
              id="register-confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setConfirmPassword(e.target.value);
                if (errors.confirmPassword)
                  setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }}
              autoComplete="new-password"
              aria-required="true"
              aria-invalid={errors.confirmPassword ? 'true' : undefined}
              aria-describedby={
                errors.confirmPassword ? 'register-confirm-password-error' : undefined
              }
              className={inputClasses(!!errors.confirmPassword)}
              placeholder="Re-enter your password"
            />
            {errors.confirmPassword && (
              <p
                id="register-confirm-password-error"
                role="alert"
                className="mt-1 text-xs text-error-foreground dark:text-red-400"
              >
                {errors.confirmPassword}
              </p>
            )}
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
            Create Account
          </Button>

          {/* Login link */}
          <p className="mt-6 text-center text-sm text-foreground-muted dark:text-foreground-muted-dark">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onNavigateLogin}
              className={clsx(
                'font-medium text-primary-500 hover:text-primary-400',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded',
                'transition-colors duration-150',
              )}
            >
              Sign in
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
