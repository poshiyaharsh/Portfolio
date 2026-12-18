import React from 'react';

interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
}

export function BrandMark({ className = '', showWordmark = true }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill="#080B12"
          stroke="#202B3C"
          strokeWidth="1.5"
        />
        <path
          d="M10 10V26M10 18H17M17 10V26"
          stroke="#F4F5F7"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 26V10H25.2C27.4 10 28.8 11.4 28.8 13.6C28.8 15.8 27.4 17.2 25.2 17.2H21"
          stroke="#4F8CFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="26.5" cy="24.5" r="1.75" fill="#64E9EE" />
      </svg>
      {showWordmark && (
        <span className="font-semibold tracking-tight text-sm sm:text-base text-[var(--text-primary)] whitespace-nowrap">
          Harsh Poshiya<span className="text-[var(--accent-primary)]">.</span>
        </span>
      )}
    </span>
  );
}
