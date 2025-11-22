
import React from 'react';

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9.93 13.5A7.1 7.1 0 0 1 2.8 6.43" />
    <path d="M14.07 10.5A7.1 7.1 0 0 1 21.2 17.57" />
    <path d="M12 2v4" />
    <path d="M12 18v4" />
    <path d="M22 12h-4" />
    <path d="M6 12H2" />
    <path d="m19.07 4.93-1.41 1.41" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 19.07-1.41-1.41" />
    <path d="m6.34 6.34-1.41-1.41" />
  </svg>
);

export default SparklesIcon;
