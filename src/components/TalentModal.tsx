import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus, X } from 'lucide-react';
import { useEffect } from 'react';
import { TalentProfile } from '../types/talent';
import { CompCardPlate } from './CompCardPlate';

interface TalentModalProps {
  profile: TalentProfile | null;
  isShortlisted: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleShortlist: (profileId: string) => void;
}

export function TalentModal({
  profile,
  isShortlisted,
  onClose,
  onPrev,
  onNext,
  onToggleShortlist,
}: TalentModalProps) {
  useEffect(() => {
    if (!profile) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [profile, onClose, onPrev, onNext]);

  if (!profile) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="talent-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[980px] max-h-[92vh] bg-white text-[#0E0E0E] border border-[#D6D6D2] overflow-y-auto editorial-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E0]">
          <div className="flex items-center gap-2 text-[12px] text-[#686868]">
            <span className="font-mono tabular-nums text-[#0E0E0E]">
              No. {profile.archiveNumber}
            </span>
            <span aria-hidden="true">/</span>
            <span>{profile.division}</span>
            {profile.featured && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-[#9B1C2E] font-medium">Featured Roster</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous profile"
              className="inline-flex items-center justify-center w-9 h-9 border border-[#D6D6D2] hover:border-[#0E0E0E] text-[#0E0E0E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next profile"
              className="inline-flex items-center justify-center w-9 h-9 border border-[#D6D6D2] hover:border-[#0E0E0E] text-[#0E0E0E] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dossier"
              className="inline-flex items-center justify-center w-9 h-9 bg-[#0E0E0E] text-white hover:bg-[#9B1C2E] transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-5 sm:p-8 items-start">
          {/* Left plate */}
          <div className="md:col-span-5">
            <CompCardPlate profile={profile} />
            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onToggleShortlist(profile.id)}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-medium transition-colors cursor-pointer min-h-[44px] border ${
                  isShortlisted
                    ? 'bg-[#9B1C2E] text-white border-[#9B1C2E] hover:bg-[#7D1524]'
                    : 'bg-[#0E0E0E] text-white border-[#0E0E0E] hover:bg-[#9B1C2E] hover:border-[#9B1C2E]'
                }`}
              >
                {isShortlisted ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Saved in Casting List</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Casting List</span>
                  </>
                )}
              </button>

              {profile.externalUrl && (
                <a
                  href={profile.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-medium border border-[#D6D6D2] text-[#0E0E0E] hover:border-[#0E0E0E] transition-colors min-h-[44px]"
                >
                  <span>{profile.externalLabel ?? 'Open External Profile'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}

              {profile.instagramUrl && (
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] font-medium border border-[#D6D6D2] text-[#0E0E0E] hover:border-[#9B1C2E] hover:text-[#9B1C2E] transition-colors min-h-[44px]"
                >
                  <span>Instagram{profile.handle ? ` (${profile.handle})` : ''}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}

              {profile.photoSourceUrl && (
                <a
                  href={profile.photoSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#686868] hover:text-[#0E0E0E] underline underline-offset-4 text-center pt-1"
                >
                  Portrait via Wikimedia / Wikipedia
                </a>
              )}
            </div>
          </div>

          {/* Right dossier details */}
          <div className="md:col-span-7 flex flex-col">
            <p className="text-[12px] text-[#686868]">
              {profile.roleLabel}
              <span aria-hidden="true" className="mx-1.5 text-[#B4B4AE]">
                ·
              </span>
              {profile.nationality}
            </p>
            <h2
              id="talent-modal-title"
              className="mt-1 font-editorial text-4xl sm:text-[2.75rem] font-medium leading-[1.08] text-[#0E0E0E]"
            >
              {profile.name}
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-[#4A4A4A]">
              {profile.bio}
            </p>

            {/* Specifications table */}
            <dl className="mt-7 border-t border-[#E4E4E0] divide-y divide-[#E4E4E0] text-[13px]">
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#686868]">Origin</dt>
                <dd className="text-[#0E0E0E] text-right">{profile.origin}</dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#686868]">Height / Format</dt>
                <dd className="text-[#0E0E0E] font-mono tabular-nums text-right">
                  {profile.heightLabel}
                </dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#686868]">Hair / Eyes</dt>
                <dd className="text-[#0E0E0E] text-right">
                  {profile.hair}
                  {profile.eyes !== profile.hair ? ` · ${profile.eyes}` : ''}
                </dd>
              </div>
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#686868]">Representation</dt>
                <dd className="text-[#0E0E0E] text-right max-w-[340px]">
                  {profile.representation}
                </dd>
              </div>
              {profile.handle && (
                <div className="py-2.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#686868]">Social Handle</dt>
                  <dd className="text-[#0E0E0E] font-mono text-right">{profile.handle}</dd>
                </div>
              )}
              <div className="py-2.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#686868]">Booking Markets</dt>
                <dd className="text-[#0E0E0E] text-right">
                  {profile.bookingMarkets.join(' · ')}
                </dd>
              </div>
            </dl>

            {/* Career Highlights / Works */}
            <div className="mt-7">
              <h3 className="text-[12px] font-semibold tracking-[0.06em] text-[#0E0E0E] pb-2 border-b border-[#E4E4E0]">
                {profile.division === 'Authors & Creators'
                  ? 'Selected Publications & Works'
                  : 'Notable Houses, Campaigns & Milestones'}
              </h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-[#333333]">
                {profile.highlights.map((item) => (
                  <li key={item} className="leading-snug py-0.5 border-b border-[#F2F2EF]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
