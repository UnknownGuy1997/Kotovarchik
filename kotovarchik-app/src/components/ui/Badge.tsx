import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'warning' | 'success' | 'outline';
}

export const Badge = ({ className, variant = 'default', ...props }: BadgeProps) => {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        {
          'bg-accent-secondary text-text-main': variant === 'default',
          'bg-status-warning/20 text-orange-700': variant === 'warning',
          'bg-status-success/20 text-green-700': variant === 'success',
          'text-text-muted border border-accent-secondary': variant === 'outline',
        },
        className
      )}
      {...props}
    />
  );
};
