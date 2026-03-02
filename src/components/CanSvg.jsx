import React from "react";

export default function CanSvg() {
  return (
    <svg
      className="w-full h-full can-glow"
      viewBox="0 0 200 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="canBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="20%" stopColor="#2a2a2a" />
          <stop offset="45%" stopColor="#3d3d3d" />
          <stop offset="60%" stopColor="#FF3D00" stopOpacity="0.9" />
          <stop offset="80%" stopColor="#CC3000" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
        <linearGradient id="canTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a4a4a" />
          <stop offset="100%" stopColor="#2a2a2a" />
        </linearGradient>
        <linearGradient id="canBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a2a2a" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>
        <linearGradient id="highlight" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="35%" stopColor="rgba(255,255,255,0.07)" />
          <stop offset="52%" stopColor="rgba(255,255,255,0.14)" />
          <stop offset="70%" stopColor="rgba(255,255,255,0.04)" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <clipPath id="canClip">
          <rect x="20" y="30" width="160" height="340" rx="10" />
        </clipPath>
      </defs>

      <ellipse cx="100" cy="368" rx="80" ry="14" fill="url(#canBottom)" />

      <rect x="20" y="32" width="160" height="336" fill="url(#canBody)" />

      <rect x="20" y="32" width="160" height="336" fill="url(#highlight)" />

      <g clipPath="url(#canClip)">
        <text
          x="100"
          y="178"
          textAnchor="middle"
          fontFamily="'Bebas Neue', sans-serif"
          fontSize="44"
          fill="rgba(245,240,232,0.95)"
          letterSpacing="5"
        >
          ITZ
        </text>
        <text
          x="100"
          y="228"
          textAnchor="middle"
          fontFamily="'Bebas Neue', sans-serif"
          fontSize="44"
          fill="rgba(245,240,232,0.95)"
          letterSpacing="5"
        >
          FIZZ
        </text>

        <line x1="55" y1="246" x2="145" y2="246" stroke="rgba(245,240,232,0.15)" strokeWidth="0.6" />

        <text
          x="100"
          y="262"
          textAnchor="middle"
          fontFamily="'DM Sans', sans-serif"
          fontSize="7"
          fill="rgba(245,240,232,0.4)"
          letterSpacing="3"
        >
          ENERGY DRINK
        </text>

        <path d="M 30 310 Q 100 300 170 310" stroke="rgba(255,61,0,0.35)" strokeWidth="1" fill="none" />
        <path d="M 30 318 Q 100 308 170 318" stroke="rgba(255,61,0,0.18)" strokeWidth="0.5" fill="none" />
      </g>

      <ellipse cx="100" cy="34" rx="80" ry="14" fill="url(#canTop)" />

      <ellipse cx="100" cy="34" rx="80" ry="14" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

      <ellipse cx="100" cy="22" rx="55" ry="10" fill="#2e2e2e" />
      <ellipse cx="100" cy="20" rx="50" ry="8" fill="#262626" />
      <rect x="90" y="10" width="20" height="14" rx="3" fill="#3a3a3a" />
      <rect x="96" y="8" width="8" height="5" rx="2" fill="#484848" />
    </svg>
  );
}