import React from 'react';
import jenishLogo from '../../assets/images/jenish-logo.jpeg';

interface JenishLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'symbol' | 'horizontal';
  theme?: 'dark' | 'light' | 'auto';
  customLogoSrc?: string;
}

export const JenishLogo: React.FC<JenishLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'full',
  theme = 'dark',
  customLogoSrc
}) => {
  // If user provided a custom uploaded logo image path, render the image tag
  if (customLogoSrc) {
    return (
      <img
        src={customLogoSrc}
        alt="Jenish Architect & Construction"
        className={`max-h-[40px] h-auto w-auto object-contain shrink-0 ${className}`}
        style={{ maxHeight: '40px' }}
        referrerPolicy="no-referrer"
      />
    );
  }

  // Dimension scaling strictly capped with max-height 40px
  const scaleMap = {
    sm: { h: 32, symbolH: 30, textJ: 'text-xs', textSub: 'text-[7.5px]' },
    md: { h: 40, symbolH: 38, textJ: 'text-base', textSub: 'text-[8.5px]' },
    lg: { h: 40, symbolH: 40, textJ: 'text-base', textSub: 'text-[9px]' },
    xl: { h: 40, symbolH: 40, textJ: 'text-lg', textSub: 'text-[9.5px]' }
  };

  const currentScale = scaleMap[size];
  const isDark = theme === 'dark' || theme === 'auto';

  // Primary Emblem Image
  const emblemSvg = (
    <img
      src={jenishLogo}
      alt="Jenish Architect & Construction Monogram"
      className="shrink-0 select-none max-h-[40px] h-full w-auto object-contain rounded-sm"
      style={{ maxHeight: '40px', height: `${Math.min(40, currentScale.symbolH)}px`, width: 'auto' }}
      referrerPolicy="no-referrer"
    />
  );

  // If only symbol is requested
  if (variant === 'symbol') {
    return (
      <div
        className={`inline-flex items-center justify-center max-h-[40px] object-contain shrink-0 ${className}`}
        style={{ maxHeight: '40px' }}
      >
        {emblemSvg}
      </div>
    );
  }

  // Full lockup (Logo + Typography)
  return (
    <div
      className={`inline-flex items-center gap-3 max-h-[40px] object-contain shrink-0 ${className}`}
      style={{ maxHeight: '40px' }}
    >
      {emblemSvg}
      
      <div className="flex flex-col justify-center">
        {/* Brand Name: J E N I S H */}
        <span
          className={`font-heading font-extrabold tracking-[0.24em] uppercase transition-colors leading-tight ${
            currentScale.textJ
          } ${isDark ? 'text-white' : 'text-[#111113]'}`}
        >
          JENISH
        </span>

        {/* Descriptor: ARCHITECT & CONSTRUCTION */}
        <span
          className={`font-sans tracking-[0.2em] uppercase font-semibold text-[8px] sm:text-[8.5px] leading-none transition-colors ${
            isDark ? 'text-[#D1D5DB]' : 'text-[#374151]'
          }`}
        >
          ARCHITECT & CONSTRUCTION
        </span>

        {/* Micro hairline accent line */}
        <div className="mt-0.5 h-[1.5px] w-full bg-gradient-to-r from-[#E5A910] via-[#FBBF24] to-transparent rounded-full opacity-80" />
      </div>
    </div>
  );
};
