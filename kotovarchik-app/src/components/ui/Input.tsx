import React from 'react';
import { cn } from '../../utils/cn';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          'flex h-12 w-full rounded-xl border border-accent-secondary/30 bg-background-light px-4 py-2 text-text-main placeholder:text-text-muted/50 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-surface-dark dark:border-white/10',
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';
