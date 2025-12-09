import React from 'react';
import { cn } from '../../utils/cn';

export const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-orange-50/50 p-4 transition-all hover:shadow-md',
        className
      )}
      {...props}
    />
  )
);
Card.displayName = 'Card';
