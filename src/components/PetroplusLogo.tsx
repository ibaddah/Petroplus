import React from 'react';
import logoImg from '../assets/images/petroplus-logo.png';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export const PetroplusLogo: React.FC<LogoProps> = ({
  className = 'h-11 w-auto',
  variant = 'dark',
}) => {
  return (
    <img
      src={logoImg}
      alt="PETROPLUS - Distribution de carburant"
      width={220}
      height={100}
      className={`object-contain select-none ${
        variant === 'light' ? 'brightness-0 invert' : ''
      } ${className}`}
      decoding="async"
    />
  );
};
