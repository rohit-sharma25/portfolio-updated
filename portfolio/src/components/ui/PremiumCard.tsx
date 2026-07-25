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
  ...props
}: PremiumCardProps) {
  return (
    <div
      className={cn(
        'relative group overflow-hidden rounded-[1.5rem] bg-[#0a0a0a] border border-white/10 transition-all duration-300 hover:border-white/25 hover:-translate-y-1 shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)]',
        className
      )}
      {...props}
    >
      <div className="relative z-10 w-full h-full p-6 md:p-8">
        {children}
      </div>
    </div>
  );
}

