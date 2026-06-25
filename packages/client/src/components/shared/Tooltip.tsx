import React, { useState, useRef, useCallback, useEffect } from 'react';
import clsx from 'clsx';
import { generateId } from '../../utils/a11y';

export interface TooltipProps {
  content: string;
  children: React.ReactElement;
  delay?: number;
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  delay = 200,
  className,
}) => {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipId = useRef(generateId('tooltip'));

  const show = useCallback(() => {
    timerRef.current = setTimeout(() => {
      setVisible(true);
    }, delay);
  }, [delay]);

  const hide = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="relative inline-flex" onMouseLeave={hide} onBlur={hide}>
      <div
        onMouseEnter={show}
        onFocus={show}
        aria-describedby={visible ? tooltipId.current : undefined}
      >
        {children}
      </div>
      {visible && (
        <div
          id={tooltipId.current}
          role="tooltip"
          className={clsx(
            'absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-60',
            'px-3 py-1.5 text-xs font-medium text-white bg-gray-900 dark:bg-gray-800 rounded-lg shadow-soft-lg',
            'whitespace-nowrap pointer-events-none',
            'animate-fade-in motion-reduce:animate-none',
            className,
          )}
        >
          {content}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
            <div className="w-2 h-2 bg-gray-900 dark:bg-gray-800 rotate-45" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Tooltip;
