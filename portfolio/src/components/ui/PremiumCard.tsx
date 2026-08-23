import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Utility function to merge tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PremiumCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  withGlow?: boolean;
}

export function PremiumCard({
  children,
  className,
  withGlow = true,
  onClick,
  ...props
}: PremiumCardProps) {
  const isInteractive = !!onClick;
  return (
    <div
      className={cn(
        'relative group overflow-hidden rounded-[1.5rem] bg-[var(--color-surface)] border border-[color-mix(in_srgb,var(--color-text-main)_10%,transparent)] transition-all duration-300 hover:border-[color-mix(in_srgb,var(--color-text-main)_25%,transparent)] hover:-translate-y-1 shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.15)]',
        isInteractive && 'cursor-pointer',
        className
      )}
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={isInteractive ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick?.(e as any); } } : undefined}
      {...props}
    >
      <div className="relative z-10 w-full h-full p-6 md:p-8">
        {children}
      </div>
    </div>
  );
}

