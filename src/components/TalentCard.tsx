import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { TalentProfile } from '../types/talent';
import { CompCardPlate } from './CompCardPlate';

interface TalentCardProps {
  profile: TalentProfile;
  isShortlisted: boolean;
  onSelect: (profile: TalentProfile) => void;
  onToggleShortlist: (profileId: string) => void;
  featuredStyle?: boolean;
}

export function TalentCard({
  profile,
  isShortlisted,
  onSelect,
  onToggleShortlist,
  featuredStyle = false,
}: TalentCardProps) {
  return (
    <article className="group flex flex-col h-full">
      <button
        type="button"
        onClick={() => onSelect(profile)}
        className="text-left block w-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9B1C2E] focus-visible:outline-offset-2"
        aria-label={`Open profile dossier for ${profile.name}`}
      >
        <CompCardPlate profile={profile} priority={featuredStyle} />
      </button>

      <div className="flex flex-col flex-1 pt-3.5 pb-2 border-b border-[#E4E4E0]">
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(profile)}
            className="text-left cursor-pointer group/title"
          >
            <h3
              className={`font-editorial font-medium leading-tight text-[#0E0E0E] group-hover/title:text-[#9B1C2E] transition-colors ${
                featuredStyle ? 'text-2xl' : 'text-[1.35rem]'
              }`}
            >
              {profile.name}
            </h3>
          </button>

          <button
            type="button"
            onClick={() => onToggleShortlist(profile.id)}
            aria-label={
              isShortlisted
                ? `Remove ${profile.name} from casting list`
                : `Add ${profile.name} to casting list`
            }
            aria-pressed={isShortlisted}
            className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer min-h-[30px] border ${
              isShortlisted
                ? 'bg-[#9B1C2E] text-white border-[#9B1C2E]'
                : 'bg-transparent text-[#0E0E0E] border-[#D6D6D2] hover:border-[#0E0E0E]'
            }`}
          >
            {isShortlisted ? (
              <>
                <Check className="w-3 h-3" aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Plus className="w-3 h-3" aria-hidden="true" />
                <span>Cast</span>
              </>
            )}
          </button>
        </div>

        {/* Clean unboxed metadata with typographic separators (no pills) */}
        <p className="mt-1.5 text-[12px] text-[#686868] leading-snug">
          <span>{profile.roleLabel}</span>
          <span aria-hidden="true" className="mx-1.5 text-[#B4B4AE]">
            ·
          </span>
          <span className="tabular-nums">{profile.heightLabel}</span>
        </p>

        {featuredStyle && (
          <p className="mt-2.5 text-[13px] text-[#4A4A4A] leading-relaxed line-clamp-3">
            {profile.bio}
          </p>
        )}

        <div className="mt-auto pt-3 flex items-center justify-between gap-2 text-[12px]">
          <button
            type="button"
            onClick={() => onSelect(profile)}
            className="text-[#0E0E0E] font-medium hover:text-[#9B1C2E] transition-colors underline underline-offset-4 decoration-[#C8C8C2] hover:decoration-[#9B1C2E] cursor-pointer whitespace-nowrap"
          >
            View Dossier
          </button>

          <div className="flex items-center gap-3 shrink-0">
            {profile.instagramUrl && (
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#686868] hover:text-[#9B1C2E] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {profile.externalUrl && (
              <a
                href={profile.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#686868] hover:text-[#0E0E0E] transition-colors whitespace-nowrap shrink-0"
              >
                <span>
                  {profile.externalUrl.includes('instagram.com') ? 'Instagram' : 'Profile'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
