import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export const PetroplusLogo: React.FC<LogoProps> = ({
  className = "h-11",
  variant = 'dark',
}) => {
  const textColor = variant === 'light' ? '#FFFFFF' : '#000000';

  return (
    <svg
      viewBox="0 0 460 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="PETROPLUS"
    >
      {/* Upper Red Arc - Matches exact user PNG.png */}
      <path
        d="M 85 130 C 95 68, 165 24, 255 24 C 298 24, 335 34, 355 48 C 322 36, 275 32, 238 34 C 172 38, 108 72, 85 130 Z"
        fill="#E52020"
      />

      {/* Upper Green Arc - Matches exact user PNG.png */}
      <path
        d="M 120 138 C 135 88, 185 52, 260 52 C 305 52, 342 66, 358 84 C 334 68, 292 60, 245 62 C 182 65, 138 95, 120 138 Z"
        fill="#3DAA25"
      />

      {/* Lower Left Red Swoosh - Matches exact user PNG.png */}
      <path
        d="M 75 142 C 68 156, 68 174, 82 186 C 74 175, 73 158, 80 146 Z"
        fill="#E52020"
      />

      {/* Lower Orange/Yellow Swoosh - Matches exact user PNG.png */}
      <path
        d="M 82 184 C 104 204, 155 212, 205 204 C 235 198, 255 188, 265 180 C 242 190, 210 196, 178 194 C 135 192, 98 176, 82 184 Z"
        fill="#FAA61A"
      />

      {/* The wordmark PETROPLUS in exact geometric font */}
      <text
        x="230"
        y="136"
        textAnchor="middle"
        fontFamily="'Michroma', 'Orbitron', 'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="48"
        letterSpacing="2"
        fill={textColor}
      >
        PETROPLUS
      </text>
    </svg>
  );
};
