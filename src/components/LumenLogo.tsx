import React from 'react';

interface LumenLogoProps {
  className?: string;
  isDarkMode?: boolean;
}

export default function LumenLogo({ className = "h-8", isDarkMode = true }: LumenLogoProps) {
  // Brand color for active dots is #FF5300 as established by the app's visual identity.
  // Traditional color is black (light theme) or white (dark theme). 
  // Let's mix both beautifully: dotActiveColor as #FF5300, or a theme-aware dynamic shade.
  // Actually, let's use the signature orange #FF5300 for active dots, as it matches the dotLumen visual system.
  const dotActiveColor = "#FF5300";
  const textColor = isDarkMode ? "#f1f5f9" : "#0f172a";
  const inactiveColor = isDarkMode ? "rgba(241, 245, 249, 0.16)" : "rgba(15, 23, 42, 0.12)";
  const dotSquareColor = isDarkMode ? "#f1f5f9" : "#0f172a";

  return (
    <svg 
      viewBox="0 0 160 38" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Row 1 */}
      <circle cx="8" cy="8" r="3.5" fill={inactiveColor} />
      <circle cx="20" cy="8" r="3.5" fill={inactiveColor} />
      <circle cx="32" cy="8" r="3.5" fill={dotActiveColor} />
      <circle cx="44" cy="8" r="3.5" fill={inactiveColor} />

      {/* Row 2 */}
      <circle cx="8" cy="20" r="3.5" fill={inactiveColor} />
      <circle cx="20" cy="20" r="3.5" fill={inactiveColor} />
      <circle cx="32" cy="20" r="3.5" fill={dotActiveColor} />
      <circle cx="44" cy="20" r="3.5" fill={inactiveColor} />

      {/* Row 3 */}
      <circle cx="8" cy="32" r="3.5" fill={inactiveColor} />
      <circle cx="20" cy="32" r="3.5" fill={dotActiveColor} />
      <circle cx="32" cy="32" r="3.5" fill={dotActiveColor} />
      <circle cx="44" cy="32" r="3.5" fill={inactiveColor} />

      {/* Small square dot representing . in .lumen */}
      <rect x="52.5" y="29.5" width="4" height="4" fill={dotSquareColor} />

      {/* 'lumen' text */}
      <text 
        x="60" 
        y="34" 
        fontFamily='"Arimo", "Inter", sans-serif' 
        fontWeight="300" 
        fontSize="29" 
        letterSpacing="-0.035em" 
        fill={textColor}
      >
        lumen
      </text>
    </svg>
  );
}
