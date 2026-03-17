import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
}

const Logo: React.FC<LogoProps> = ({ className = '', color = 'currentColor' }) => {
  return (
    <svg
      viewBox="0 0 200 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Logo Mark - Abstract 'A' shape with tech feel */}
      <g transform="translate(0, 4)">
        {/* Outer hexagon */}
        <path
          d="M16 0L29.856 8V24L16 32L2.144 24V8L16 0Z"
          stroke={color}
          strokeWidth="2"
          fill="none"
          opacity="0.9"
        />
        {/* Inner 'A' structure */}
        <path
          d="M16 6L24 20H8L16 6Z"
          fill={color}
          opacity="0.8"
        />
        {/* Tech dot */}
        <circle
          cx="16"
          cy="24"
          r="3"
          fill={color}
          opacity="0.6"
        />
        {/* Connection lines */}
        <line
          x1="16"
          y1="6"
          x2="16"
          y2="21"
          stroke={color}
          strokeWidth="1.5"
          opacity="0.5"
        />
      </g>

      {/* Brand Text */}
      <text
        x="42"
        y="28"
        fill={color}
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="20"
        fontWeight="600"
        letterSpacing="-0.02em"
      >
        Aventry
      </text>
      <text
        x="118"
        y="28"
        fill={color}
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="20"
        fontWeight="400"
        letterSpacing="-0.02em"
        opacity="0.7"
      >
        Labs
      </text>
    </svg>
  );
};

export default Logo;
