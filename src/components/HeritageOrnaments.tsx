import React, { useState } from 'react';

export function JyotishCrestLogo({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke="#C69A45" strokeWidth="1.2" strokeOpacity="0.85" />
      <circle cx="32" cy="32" r="23" stroke="#E2C17A" strokeWidth="1" strokeDasharray="2 3" />
      <circle cx="32" cy="32" r="16" stroke="#C69A45" strokeWidth="1.2" />
      {/* 12 Subtle zodiac spokes */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 32 + Math.cos(angle) * 16;
        const y1 = 32 + Math.sin(angle) * 16;
        const x2 = 32 + Math.cos(angle) * 28.5;
        const y2 = 32 + Math.sin(angle) * 28.5;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#C69A45"
            strokeWidth="0.9"
            strokeOpacity="0.7"
          />
        );
      })}
      {/* Inner sacred star */}
      <polygon
        points="32,19 35.5,28.5 45,32 35.5,35.5 32,45 28.5,35.5 19,32 28.5,28.5"
        stroke="#E2C17A"
        strokeWidth="1.1"
        fill="#C69A45"
        fillOpacity="0.16"
      />
      <circle cx="32" cy="32" r="3.5" fill="#E2C17A" />
    </svg>
  );
}

export function OrnamentalKicker({
  children,
  light = false,
  align = 'center',
}: {
  children: React.ReactNode;
  light?: boolean;
  align?: 'left' | 'center';
}) {
  const lineColor = light ? 'bg-[#C69A45]/60' : 'bg-[#C69A45]/75';
  const textColor = light ? 'text-[#E2C17A]' : 'text-[#8F6420]';

  return (
    <div
      className={`flex items-center gap-3 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      }`}
    >
      {align === 'center' && <span className={`h-px w-8 sm:w-12 ${lineColor}`} aria-hidden="true" />}
      <span
        className={`text-xs font-semibold tracking-[0.22em] uppercase ${textColor}`}
      >
        {children}
      </span>
      <span className={`h-px w-8 sm:w-12 ${lineColor}`} aria-hidden="true" />
    </div>
  );
}

export function HeritageSectionDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[160px] bg-gradient-to-r from-transparent to-[#C69A45]/60" />
      <svg viewBox="0 0 36 36" className="w-7 h-7 text-[#C69A45] shrink-0" fill="none">
        <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.6" />
        <polygon
          points="18,6 20.8,15.2 30,18 20.8,20.8 18,30 15.2,20.8 6,18 15.2,15.2"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <circle cx="18" cy="18" r="2.2" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 max-w-[160px] bg-gradient-to-l from-transparent to-[#C69A45]/60" />
    </div>
  );
}

export function MandalaWatermark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="160" cy="160" r="150" stroke="#C69A45" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="160" cy="160" r="126" stroke="#C69A45" strokeWidth="1" />
      <circle cx="160" cy="160" r="92" stroke="#C69A45" strokeWidth="0.9" />
      <circle cx="160" cy="160" r="56" stroke="#C69A45" strokeWidth="0.9" />
      {Array.from({ length: 12 }).map((_, idx) => {
        const a = (idx * 30 * Math.PI) / 180;
        return (
          <g key={idx}>
            <line
              x1={160 + Math.cos(a) * 56}
              y1={160 + Math.sin(a) * 56}
              x2={160 + Math.cos(a) * 150}
              y2={160 + Math.sin(a) * 150}
              stroke="#C69A45"
              strokeWidth="0.8"
            />
            <circle
              cx={160 + Math.cos(a) * 126}
              cy={160 + Math.sin(a) * 126}
              r="3"
              fill="#C69A45"
              fillOpacity="0.55"
            />
          </g>
        );
      })}
      <polygon
        points="160,82 184,136 238,160 184,184 160,238 136,184 82,160 136,136"
        stroke="#C69A45"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Custom antique-parchment SVG illustrations for the three additional specialised services
 * so all 9 service cards share one harmonious hand-crafted heritage aesthetic.
 */
export function ServiceHeritageIllustration({
  type,
}: {
  type: 'planetary' | 'muhurta' | 'prashna';
}) {
  if (type === 'planetary') {
    return (
      <svg viewBox="0 0 180 116" className="w-full h-full" fill="none" aria-hidden="true">
        <rect width="180" height="116" fill="#F6E8CC" />
        <circle cx="90" cy="58" r="46" stroke="#9A6F2A" strokeWidth="1.1" strokeDasharray="3 3" />
        <circle cx="90" cy="58" r="32" stroke="#7A4C1F" strokeWidth="1.1" />
        <circle cx="90" cy="58" r="16" stroke="#9A6F2A" strokeWidth="1.2" fill="#E6C77E" fillOpacity="0.28" />
        {/* Sun core */}
        <circle cx="90" cy="58" r="7" fill="#C69A45" />
        {/* Navagraha orbital nodes */}
        {[
          { cx: 136, cy: 58, r: 4.5, fill: '#5B1424' },
          { cx: 48, cy: 40, r: 4, fill: '#9A6F2A' },
          { cx: 118, cy: 26, r: 3.8, fill: '#7A4C1F' },
          { cx: 64, cy: 84, r: 4.2, fill: '#5B1424' },
          { cx: 116, cy: 82, r: 3.5, fill: '#C69A45' },
          { cx: 58, cy: 58, r: 3.2, fill: '#7A4C1F' },
        ].map((p, idx) => (
          <circle
            key={idx}
            cx={p.cx}
            cy={p.cy}
            r={p.r}
            fill={p.fill}
            stroke="#FFF4DF"
            strokeWidth="1"
          />
        ))}
        {/* Ringed Saturn accent */}
        <ellipse
          cx="136"
          cy="58"
          rx="9"
          ry="3.2"
          transform="rotate(-22 136 58)"
          stroke="#C69A45"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (type === 'muhurta') {
    return (
      <svg viewBox="0 0 180 116" className="w-full h-full" fill="none" aria-hidden="true">
        <rect width="180" height="116" fill="#F6E8CC" />
        {/* Traditional Panchang wheel & sacred Kalash timing dial */}
        <circle cx="90" cy="58" r="44" stroke="#8C5F22" strokeWidth="1.4" fill="#FBF2DF" />
        <circle cx="90" cy="58" r="36" stroke="#C69A45" strokeWidth="1" strokeDasharray="2 3" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={90 + Math.cos(a) * 31}
              y1={58 + Math.sin(a) * 31}
              x2={90 + Math.cos(a) * 40}
              y2={58 + Math.sin(a) * 40}
              stroke="#7A4C1F"
              strokeWidth="1.2"
            />
          );
        })}
        {/* Auspicious clock / ghati hands */}
        <line x1="90" y1="58" x2="90" y2="32" stroke="#430D1D" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="90" y1="58" x2="112" y2="48" stroke="#9A6F2A" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="90" cy="58" r="4" fill="#430D1D" stroke="#E2C17A" strokeWidth="1.2" />
        {/* Crescent & Sun symbols */}
        <circle cx="32" cy="30" r="6" stroke="#C69A45" strokeWidth="1.2" fill="#E6C77E" fillOpacity="0.4" />
        <path d="M148 24 A8 8 0 1 0 156 35 A6.2 6.2 0 1 1 148 24 Z" fill="#8C5F22" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 116" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="180" height="116" fill="#F6E8CC" />
      {/* Classical Prashna Kundli diamond chart with sacred central bindu */}
      <rect x="44" y="14" width="92" height="88" stroke="#7A4C1F" strokeWidth="1.5" fill="#FBF2DF" />
      <line x1="44" y1="14" x2="136" y2="102" stroke="#9A6F2A" strokeWidth="1.1" />
      <line x1="136" y1="14" x2="44" y2="102" stroke="#9A6F2A" strokeWidth="1.1" />
      <polygon points="90,14 136,58 90,102 44,58" stroke="#7A4C1F" strokeWidth="1.3" fill="none" />
      <circle cx="90" cy="58" r="13" fill="#430D1D" fillOpacity="0.08" stroke="#C69A45" strokeWidth="1.1" />
      <text
        x="90"
        y="63"
        textAnchor="middle"
        fill="#430D1D"
        fontSize="16"
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="600"
      >
        ?
      </text>
      <circle cx="90" cy="32" r="2.2" fill="#9A6F2A" />
      <circle cx="90" cy="84" r="2.2" fill="#9A6F2A" />
      <circle cx="64" cy="58" r="2.2" fill="#9A6F2A" />
      <circle cx="116" cy="58" r="2.2" fill="#9A6F2A" />
    </svg>
  );
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F5E8CF] text-[#430D1D] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <JyotishCrestLogo className="w-10 h-10 mb-2 opacity-70" />
        <span className="font-serif text-xs font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
