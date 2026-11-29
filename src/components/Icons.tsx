import React from "react";

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      display="block"
      role="presentation"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M 0 0 L 14 0"
        fill="transparent"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(5 12)"
      />
      <path
        d="M 0 0 L 7 7 L 0 14"
        fill="transparent"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(12 5)"
      />
    </svg>
  );
}

export function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      display="block"
      role="presentation"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M 0 0 L 6 6 L 12 0"
        fill="transparent"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(6 9)"
      />
    </svg>
  );
}

export function SelectChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M 3.5 6 L 8 10.5 L 12.5 6"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
