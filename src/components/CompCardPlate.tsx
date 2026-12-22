import { useState } from 'react';
import { PlateTone, TalentProfile } from '../types/talent';

interface CompCardPlateProps {
  profile: TalentProfile;
  compact?: boolean;
  priority?: boolean;
}

const TONE_STYLES: Record<
  PlateTone,
  { bg: string; ink: string; muted: string; stroke: string; border: string }
> = {
  obsidian: {
    bg: 'bg-[#121212]',
    ink: 'text-[#F5F5F2]',
    muted: 'text-[#A8A8A2]',
    stroke: '#3A3A36',
    border: 'border-[#121212]',
  },
  alabaster: {
    bg: 'bg-[#F3F2EE]',
    ink: 'text-[#121212]',
    muted: 'text-[#5E5E59]',
    stroke: '#D2D0C8',
    border: 'border-[#E4E3DE]',
  },
  silver: {
    bg: 'bg-[#E5E7E9]',
    ink: 'text-[#141618]',
    muted: 'text-[#525860]',
    stroke: '#C4C8CE',
    border: 'border-[#D5D8DC]',
  },
  stone: {
    bg: 'bg-[#EAE6DF]',
    ink: 'text-[#1D1B18]',
    muted: 'text-[#5F5A52]',
    stroke: '#CFC9BE',
    border: 'border-[#DDD8CF]',
  },
  slate: {
    bg: 'bg-[#1F2226]',
    ink: 'text-[#F0F2F4]',
    muted: 'text-[#9CA3AF]',
    stroke: '#42474F',
    border: 'border-[#1F2226]',
  },
  graphite: {
    bg: 'bg-[#2A2927]',
    ink: 'text-[#F4F3F0]',
    muted: 'text-[#B2AEA7]',
    stroke: '#4E4B47',
    border: 'border-[#2A2927]',
  },
};

export function CompCardPlate({
  profile,
  compact = false,
  priority = false,
}: CompCardPlateProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const tone = TONE_STYLES[profile.plateTone];
  const showPhoto = Boolean(profile.photoUrl && !imgFailed);

  if (showPhoto) {
    return (
      <div
        className={`relative w-full ${
          compact ? 'aspect-[4/3]' : 'aspect-[3/4]'
        } bg-[#1A1A1A] border border-[#E4E4E0] overflow-hidden select-none`}
      >
        <img
          src={profile.photoUrl}
          alt={`${profile.name} — ${profile.roleLabel}`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Measured top & bottom gradient scrims for crisp WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/60 via-black/25 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/35 to-transparent pointer-events-none"
        />

        {/* Top metadata index */}
        <div className="relative z-10 flex items-start justify-between p-4 sm:p-5 text-white/95">
          <span className="font-mono text-[11px] tracking-[0.12em] tabular-nums">
            No. {profile.archiveNumber}
          </span>
          <span className="text-[11px] font-medium tracking-[0.04em]">
            {profile.division}
          </span>
        </div>

        {/* Bottom plate caption */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 p-4 sm:p-5 text-white/95">
          <span className="text-[11px] truncate">{profile.nationality}</span>
          <span className="font-mono text-[11px] tabular-nums whitespace-nowrap shrink-0">
            {profile.heightCm
              ? `${profile.heightCm} cm`
              : profile.division === 'Petite'
              ? 'Petite'
              : 'Author'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${
        compact ? 'aspect-[4/3]' : 'aspect-[3/4]'
      } ${tone.bg} ${tone.ink} border ${tone.border} overflow-hidden select-none transition-transform duration-300 ease-out group-hover:scale-[1.015]`}
    >
      {/* Subtle architectural hairline SVG geometry */}
      <svg
        viewBox="0 0 300 400"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {profile.platePattern === 'arch' && (
          <>
            <path
              d="M 48 370 L 48 165 A 102 102 0 0 1 252 165 L 252 370"
              stroke={tone.stroke}
              strokeWidth="1"
            />
            <line x1="24" y1="340" x2="276" y2="340" stroke={tone.stroke} strokeWidth="0.75" />
          </>
        )}
        {profile.platePattern === 'frame' && (
          <>
            <rect x="26" y="26" width="248" height="348" stroke={tone.stroke} strokeWidth="1" />
            <rect x="38" y="38" width="224" height="324" stroke={tone.stroke} strokeWidth="0.5" />
          </>
        )}
        {profile.platePattern === 'crosshair' && (
          <>
            <line x1="150" y1="24" x2="150" y2="376" stroke={tone.stroke} strokeWidth="0.75" />
            <line x1="24" y1="200" x2="276" y2="200" stroke={tone.stroke} strokeWidth="0.75" />
            <circle cx="150" cy="200" r="96" stroke={tone.stroke} strokeWidth="0.75" />
          </>
        )}
        {profile.platePattern === 'split' && (
          <>
            <line x1="150" y1="0" x2="150" y2="400" stroke={tone.stroke} strokeWidth="0.75" />
            <rect x="34" y="88" width="232" height="224" stroke={tone.stroke} strokeWidth="0.75" />
          </>
        )}
        {profile.platePattern === 'column' && (
          <>
            <line x1="76" y1="30" x2="76" y2="370" stroke={tone.stroke} strokeWidth="0.75" />
            <line x1="224" y1="30" x2="224" y2="370" stroke={tone.stroke} strokeWidth="0.75" />
            <line x1="30" y1="62" x2="270" y2="62" stroke={tone.stroke} strokeWidth="0.75" />
            <line x1="30" y1="338" x2="270" y2="338" stroke={tone.stroke} strokeWidth="0.75" />
          </>
        )}
        {profile.platePattern === 'horizon' && (
          <>
            <line x1="24" y1="138" x2="276" y2="138" stroke={tone.stroke} strokeWidth="0.75" />
            <line x1="24" y1="262" x2="276" y2="262" stroke={tone.stroke} strokeWidth="0.75" />
            <ellipse cx="150" cy="200" rx="112" ry="62" stroke={tone.stroke} strokeWidth="0.75" />
          </>
        )}
      </svg>

      {/* Top metadata index */}
      <div className="relative z-10 flex items-start justify-between p-4 sm:p-5">
        <span className={`font-mono text-[11px] tracking-[0.12em] tabular-nums ${tone.muted}`}>
          No. {profile.archiveNumber}
        </span>
        <span className={`text-[11px] font-medium tracking-[0.04em] ${tone.muted}`}>
          {profile.division}
        </span>
      </div>

      {/* Centered high-contrast serif monogram fallback */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <span
          className={`font-editorial font-normal leading-none tracking-[0.08em] ${
            compact ? 'text-5xl' : 'text-[4.5rem] sm:text-[5.25rem]'
          }`}
        >
          {profile.monogram}
        </span>
        {profile.handle && (
          <span className={`mt-3 font-mono text-[11px] tracking-[0.02em] ${tone.muted}`}>
            {profile.handle}
          </span>
        )}
      </div>

      {/* Bottom plate caption */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 p-4 sm:p-5">
        <span className={`text-[11px] truncate ${tone.muted}`}>
          {profile.nationality}
        </span>
        <span className={`font-mono text-[11px] tabular-nums whitespace-nowrap shrink-0 ${tone.muted}`}>
          {profile.heightCm ? `${profile.heightCm} cm` : profile.division === 'Petite' ? 'Petite' : 'Author'}
        </span>
      </div>
    </div>
  );
}
