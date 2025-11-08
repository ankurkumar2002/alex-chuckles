import React from 'react';

export const AlexIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeWidth="6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Head shape */}
    <circle cx="50" cy="50" r="45" />

    {/* Left eye (winking) */}
    <path d="M30 45 Q 35 40 40 45" />

    {/* Right eye */}
    <circle cx="65" cy="45" r="4" fill="currentColor" />

    {/* Smile */}
    <path d="M35 65 Q 50 80 65 65" />
  </svg>
);