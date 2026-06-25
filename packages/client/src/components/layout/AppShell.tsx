import React, { useCallback, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { useAuthStore } from '../../state/authStore';
import { useUiStore } from '../../state/uiStore';
import { ThemeToggle } from '../shared/ThemeToggle';

export interface AppShellProps {
  children: React.ReactNode;
}

interface NavItem {
  label: string;
  to: string;
}

const navItems: NavItem[] = [
  { label: 'Play', to: '/' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'Stats', to: '/stats' },
];

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const isGuest = useAuthStore((s) => s.isGuest);
  const logout = useAuthStore((s) => s.logout);
  const sidebarOpen = useUiStore((s) => s.sidebarOpen);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const openModal = useUiStore((s) => s.openModal);

  const drawerRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  const closeSidebar = useCallback(() => {
    if (sidebarOpen) {
      toggleSidebar();
    }
  }, [sidebarOpen, toggleSidebar]);

  // Close drawer on ESC
  useEffect(() => {
    if (!sidebarOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSidebar();
        hamburgerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen, closeSidebar]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  // Close sidebar on route change
  useEffect(() => {
    closeSidebar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const handleLogout = useCallback(() => {
    logout();
    closeSidebar();
  }, [logout, closeSidebar]);

  const handleSettingsClick = useCallback(() => {
    openModal('settings');
    closeSidebar();
  }, [openModal, closeSidebar]);

  const isActive = (path: string): boolean => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark text-foreground dark:text-foreground-dark">
      {/* Header */}
      <header
        className={clsx(
          'sticky top-0 z-40',
          'bg-surface/80 dark:bg-surface-dark/80',
          'backdrop-blur-lg',
          'border-b border-border dark:border-border-dark',
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Logo + Nav */}
            <div className="flex items-center gap-8">
              {/* Logo */}
              <Link
                to="/"
                className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg"
              >
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                  Delve
                </span>
              </Link>

              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={clsx(
                      'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ease-out',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                      'motion-reduce:transition-none',
                      isActive(item.to)
                        ? 'bg-primary-500/10 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400'
                        : 'text-foreground-muted dark:text-foreground-muted-dark hover:bg-surface-raised dark:hover:bg-surface-raised-dark hover:text-foreground dark:hover:text-foreground-dark',
                    )}
                    aria-current={isActive(item.to) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Right: Auth + Theme + Settings + Hamburger */}
            <div className="flex items-center gap-2">
              {/* Desktop Auth */}
              <div className="hidden md:flex items-center gap-2">
                {!isGuest && user ? (
                  <>
                    <span className="text-sm font-medium text-foreground-muted dark:text-foreground-muted-dark">
                      {user.displayName}
                    </span>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className={clsx(
                        'px-3 py-1.5 text-sm font-medium rounded-lg',
                        'text-foreground-muted dark:text-foreground-muted-dark',
                        'hover:bg-surface-raised dark:hover:bg-surface-raised-dark',
                        'hover:text-foreground dark:hover:text-foreground-dark',
                        'transition-all duration-200 ease-out',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                        'motion-reduce:transition-none',
                      )}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="flex items-center gap-1">
                    <Link
                      to="/login"
                      className={clsx(
                        'px-3 py-1.5 text-sm font-medium rounded-lg',
                        'text-foreground-muted dark:text-foreground-muted-dark',
                        'hover:bg-surface-raised dark:hover:bg-surface-raised-dark',
                        'hover:text-foreground dark:hover:text-foreground-dark',
                        'transition-all duration-200 ease-out',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                        'motion-reduce:transition-none',
                      )}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className={clsx(
                        'px-3 py-1.5 text-sm font-medium rounded-xl',
                        'bg-gradient-to-br from-primary-600 to-secondary-500 text-white',
                        'shadow-lg hover:shadow-xl hover:-translate-y-0.5',
                        'transition-all duration-200 ease-out',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                        'motion-reduce:transition-none motion-reduce:transform-none',
                      )}
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>

              <ThemeToggle />

              {/* Settings gear */}
              <button
                type="button"
                onClick={handleSettingsClick}
                className={clsx(
                  'hidden md:inline-flex p-2 rounded-xl',
                  'text-foreground-muted dark:text-foreground-muted-dark',
                  'hover:bg-surface-raised dark:hover:bg-surface-raised-dark',
                  'hover:text-foreground dark:hover:text-foreground-dark',
                  'transition-all duration-200 ease-out',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                  'motion-reduce:transition-none',
                )}
                aria-label="Settings"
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
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.573-1.066z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </button>

              {/* Mobile hamburger */}
              <button
                ref={hamburgerRef}
                type="button"
                onClick={toggleSidebar}
                className={clsx(
                  'md:hidden p-2 rounded-xl',
                  'text-foreground-muted dark:text-foreground-muted-dark',
                  'hover:bg-surface-raised dark:hover:bg-surface-raised-dark',
                  'hover:text-foreground dark:hover:text-foreground-dark',
                  'transition-all duration-200 ease-out',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                  'motion-reduce:transition-none',
                )}
                aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={sidebarOpen}
                aria-controls="mobile-drawer"
              >
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  {sidebarOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      {sidebarOpen && (
        <div
          className={clsx(
            'fixed inset-0 z-50 md:hidden',
            'bg-black/50 backdrop-blur-sm',
            'animate-fade-in motion-reduce:animate-none',
          )}
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal={sidebarOpen}
        aria-label="Mobile navigation"
        className={clsx(
          'fixed top-0 right-0 z-50 h-full w-72 md:hidden',
          'bg-surface dark:bg-surface-dark',
          'border-l border-border dark:border-border-dark',
          'shadow-soft-xl',
          'transition-transform duration-300 ease-out',
          'motion-reduce:transition-none',
          sidebarOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex flex-col h-full">
          {/* Drawer header */}
          <div className="flex items-center justify-between px-4 h-16 border-b border-border dark:border-border-dark">
            <span className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              Delve
            </span>
            <button
              type="button"
              onClick={closeSidebar}
              className={clsx(
                'p-2 rounded-xl',
                'text-foreground-muted dark:text-foreground-muted-dark',
                'hover:bg-surface-raised dark:hover:bg-surface-raised-dark',
                'hover:text-foreground dark:hover:text-foreground-dark',
                'transition-all duration-200 ease-out',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                'motion-reduce:transition-none',
              )}
              aria-label="Close menu"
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

          {/* Drawer nav */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={clsx(
                  'flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ease-out',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                  'motion-reduce:transition-none',
                  isActive(item.to)
                    ? 'bg-primary-500/10 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400'
                    : 'text-foreground-muted dark:text-foreground-muted-dark hover:bg-surface-raised dark:hover:bg-surface-raised-dark hover:text-foreground dark:hover:text-foreground-dark',
                )}
                aria-current={isActive(item.to) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}

            {/* Settings in mobile */}
            <button
              type="button"
              onClick={handleSettingsClick}
              className={clsx(
                'flex items-center w-full px-4 py-3 rounded-xl text-sm font-medium',
                'text-foreground-muted dark:text-foreground-muted-dark',
                'hover:bg-surface-raised dark:hover:bg-surface-raised-dark',
                'hover:text-foreground dark:hover:text-foreground-dark',
                'transition-all duration-200 ease-out',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                'motion-reduce:transition-none',
              )}
            >
              <svg
                className="h-5 w-5 mr-3"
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
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.573-1.066z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Settings
            </button>
          </nav>

          {/* Drawer footer: auth */}
          <div className="px-3 py-4 border-t border-border dark:border-border-dark">
            {!isGuest && user ? (
              <div className="space-y-3">
                <div className="px-4">
                  <p className="text-sm font-medium text-foreground dark:text-foreground-dark truncate">
                    {user.displayName}
                  </p>
                  <p className="text-xs text-foreground-muted dark:text-foreground-muted-dark truncate">
                    @{user.username}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={clsx(
                    'flex items-center w-full px-4 py-2.5 rounded-xl text-sm font-medium',
                    'text-error-foreground dark:text-error',
                    'hover:bg-error-light dark:hover:bg-error-dark/30',
                    'transition-all duration-200 ease-out',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                    'motion-reduce:transition-none',
                  )}
                >
                  <svg
                    className="h-5 w-5 mr-3"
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
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                  Logout
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <Link
                  to="/login"
                  className={clsx(
                    'flex items-center justify-center w-full px-4 py-2.5 rounded-xl text-sm font-medium',
                    'bg-surface-raised dark:bg-surface-raised-dark',
                    'text-foreground dark:text-foreground-dark',
                    'border border-border dark:border-border-dark',
                    'hover:bg-primary-50 dark:hover:bg-primary-950/30',
                    'transition-all duration-200 ease-out',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                    'motion-reduce:transition-none',
                  )}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className={clsx(
                    'flex items-center justify-center w-full px-4 py-2.5 rounded-xl text-sm font-medium',
                    'bg-gradient-to-br from-primary-600 to-secondary-500 text-white',
                    'shadow-lg hover:shadow-xl',
                    'transition-all duration-200 ease-out',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                    'motion-reduce:transition-none motion-reduce:transform-none',
                  )}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>
    </div>
  );
};

export default AppShell;
