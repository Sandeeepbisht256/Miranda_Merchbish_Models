import { ArrowUpRight, Check, LayoutGrid, List, Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DIVISIONS, Division, REGIONS, Region, TalentProfile } from '../types/talent';
import { TalentCard } from './TalentCard';

interface RosterDirectoryProps {
  profiles: TalentProfile[];
  shortlistIds: Set<string>;
  selectedDivision: Division | 'All';
  onDivisionChange: (div: Division | 'All') => void;
  onSelectProfile: (profile: TalentProfile) => void;
  onToggleShortlist: (profileId: string) => void;
  onVisibleProfilesChange?: (ids: string[]) => void;
}

type SortKey = 'featured' | 'name-asc' | 'height-desc' | 'height-asc' | 'archive';
type ViewMode = 'grid' | 'table';

const PAGE_SIZE = 24;

export function RosterDirectory({
  profiles,
  shortlistIds,
  selectedDivision,
  onDivisionChange,
  onSelectProfile,
  onToggleShortlist,
}: RosterDirectoryProps) {
  const [query, setQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<Region | 'All'>('All');
  const [sortKey, setSortKey] = useState<SortKey>('featured');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = profiles.filter((p) => {
      if (selectedDivision !== 'All' && p.division !== selectedDivision) return false;
      if (selectedRegion !== 'All' && p.region !== selectedRegion) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.nationality.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.division.toLowerCase().includes(q) ||
        p.roleLabel.toLowerCase().includes(q) ||
        p.representation.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q)) ||
        (p.handle ? p.handle.toLowerCase().includes(q) : false)
      );
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      switch (sortKey) {
        case 'featured':
          if (a.featured !== b.featured) return a.featured ? -1 : 1;
          return Number(a.archiveNumber) - Number(b.archiveNumber);
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'height-desc':
          return (b.heightCm ?? -1) - (a.heightCm ?? -1);
        case 'height-asc': {
          const ha = a.heightCm ?? 999;
          const hb = b.heightCm ?? 999;
          return ha - hb;
        }
        case 'archive':
        default:
          return Number(a.archiveNumber) - Number(b.archiveNumber);
      }
    });

    return sorted;
  }, [profiles, query, selectedDivision, selectedRegion, sortKey]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const divisionCounts = useMemo(() => {
    const map: Record<string, number> = { All: profiles.length };
    for (const p of profiles) {
      map[p.division] = (map[p.division] || 0) + 1;
    }
    return map;
  }, [profiles]);

  const handleResetFilters = () => {
    setQuery('');
    onDivisionChange('All');
    setSelectedRegion('All');
    setSortKey('featured');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section
      id="roster"
      className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24 border-t border-[#E4E4E0]"
    >
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4E4E0]">
        <div>
          <p className="text-[12px] font-medium tracking-[0.06em] text-[#686868]">
            Complete Talent Index
          </p>
          <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.01em] text-[#0E0E0E] leading-[1.06]">
            The Full Roster
          </h2>
          <p className="mt-2.5 text-[15px] text-[#4A4A4A] max-w-[60ch]">
            Search and filter {profiles.length} genuine fashion models, global supermodels,
            runway icons, digital creators, and featured authors across eight divisions.
          </p>
        </div>

        <div className="text-[13px] text-[#686868] tabular-nums whitespace-nowrap shrink-0">
          Showing <span className="text-[#0E0E0E] font-semibold">{displayed.length}</span> of{' '}
          <span className="text-[#0E0E0E] font-semibold">{filtered.length}</span> profiles
        </div>
      </div>

      {/* Division Filter Bar (Interactive buttons) */}
      <div
        role="tablist"
        aria-label="Filter roster by division"
        className="flex flex-wrap items-center gap-1.5 py-5 border-b border-[#E4E4E0]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedDivision === 'All'}
          onClick={() => {
            onDivisionChange('All');
            setVisibleCount(PAGE_SIZE);
          }}
          className={`px-3.5 py-2 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[36px] ${
            selectedDivision === 'All'
              ? 'bg-[#0E0E0E] text-white'
              : 'bg-[#F2F2EF] text-[#4A4A4A] hover:text-[#0E0E0E] hover:bg-[#E7E7E2]'
          }`}
        >
          All ({divisionCounts.All})
        </button>

        {DIVISIONS.map((div) => (
          <button
            key={div}
            type="button"
            role="tab"
            aria-selected={selectedDivision === div}
            onClick={() => {
              onDivisionChange(div);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3.5 py-2 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[36px] ${
              selectedDivision === div
                ? 'bg-[#9B1C2E] text-white'
                : 'bg-[#F2F2EF] text-[#4A4A4A] hover:text-[#0E0E0E] hover:bg-[#E7E7E2]'
            }`}
          >
            {div} ({divisionCounts[div] || 0})
          </button>
        ))}
      </div>

      {/* Search, Region, Sort, View Toggle Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-5">
        <div className="relative flex-1 max-w-[440px]">
          <Search
            className="w-4 h-4 text-[#686868] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search name, country, brand, or agency..."
            aria-label="Search roster"
            className="w-full pl-10 pr-9 py-2.5 text-[13px] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none min-h-[42px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#686868] hover:text-[#0E0E0E] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 text-[12px] text-[#686868]">
            <span>Region</span>
            <select
              value={selectedRegion}
              onChange={(e) => {
                setSelectedRegion(e.target.value as Region | 'All');
                setVisibleCount(PAGE_SIZE);
              }}
              className="px-3 py-2 text-[13px] text-[#0E0E0E] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none min-h-[40px]"
            >
              <option value="All">All Regions</option>
              {REGIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </label>

          <label className="inline-flex items-center gap-2 text-[12px] text-[#686868]">
            <span>Sort</span>
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
              className="px-3 py-2 text-[13px] text-[#0E0E0E] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none min-h-[40px]"
            >
              <option value="featured">Featured First</option>
              <option value="name-asc">Name A–Z</option>
              <option value="height-desc">Height (Tallest)</option>
              <option value="height-asc">Height (Shortest)</option>
              <option value="archive">Archive Number</option>
            </select>
          </label>

          <div
            role="group"
            aria-label="Roster view layout"
            className="inline-flex border border-[#D6D6D2] bg-white"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              aria-label="Grid view"
              className={`px-3 py-2 inline-flex items-center gap-1.5 text-[12px] font-medium cursor-pointer min-h-[38px] whitespace-nowrap ${
                viewMode === 'grid'
                  ? 'bg-[#0E0E0E] text-white'
                  : 'text-[#4A4A4A] hover:text-[#0E0E0E]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              aria-label="Table casting sheet view"
              className={`px-3 py-2 inline-flex items-center gap-1.5 text-[12px] font-medium cursor-pointer min-h-[38px] whitespace-nowrap border-l border-[#D6D6D2] ${
                viewMode === 'table'
                  ? 'bg-[#0E0E0E] text-white'
                  : 'text-[#4A4A4A] hover:text-[#0E0E0E]'
              }`}
            >
              <List className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sheet</span>
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="my-12 py-16 px-6 text-center border border-[#E4E4E0] bg-white">
          <p className="font-editorial text-3xl text-[#0E0E0E]">No matching profiles</p>
          <p className="mt-2 text-[14px] text-[#686868]">
            Try broadening your search terms or clearing the active division and region filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 px-5 py-2.5 text-[13px] font-medium bg-[#0E0E0E] text-white hover:bg-[#9B1C2E] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {displayed.map((profile) => (
            <TalentCard
              key={profile.id}
              profile={profile}
              isShortlisted={shortlistIds.has(profile.id)}
              onSelect={onSelectProfile}
              onToggleShortlist={onToggleShortlist}
            />
          ))}
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto border-y border-[#E4E4E0] bg-white">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-[#D6D6D2] bg-[#F2F2EF] text-[12px] font-medium text-[#4A4A4A]">
                <th className="py-3 px-4 font-mono w-[74px]">No.</th>
                <th className="py-3 px-4">Talent</th>
                <th className="py-3 px-4">Division</th>
                <th className="py-3 px-4">Nationality</th>
                <th className="py-3 px-4">Height / Format</th>
                <th className="py-3 px-4">Highlights</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E0] text-[13px]">
              {displayed.map((profile) => {
                const saved = shortlistIds.has(profile.id);
                return (
                  <tr
                    key={profile.id}
                    className="hover:bg-[#FAFAFA] transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono text-[12px] text-[#686868] tabular-nums">
                      {profile.archiveNumber}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-3">
                        {profile.photoUrl ? (
                          <img
                            src={profile.photoUrl}
                            alt={profile.name}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-9 h-11 object-cover object-top bg-[#1A1A1A] border border-[#E4E4E0] shrink-0"
                          />
                        ) : (
                          <span className="w-9 h-11 bg-[#121212] text-white font-editorial text-sm flex items-center justify-center shrink-0">
                            {profile.monogram}
                          </span>
                        )}
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => onSelectProfile(profile)}
                            className="font-editorial text-[1.15rem] font-medium text-[#0E0E0E] hover:text-[#9B1C2E] transition-colors cursor-pointer text-left"
                          >
                            {profile.name}
                          </button>
                          {profile.instagramUrl && (
                            <a
                              href={profile.instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ml-2 inline-flex items-center text-[11px] font-mono text-[#686868] hover:text-[#9B1C2E] align-middle"
                              aria-label={`Open Instagram for ${profile.name}`}
                            >
                              IG
                            </a>
                          )}
                          {profile.externalUrl && (
                            <a
                              href={profile.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ml-2 inline-flex items-center text-[#686868] hover:text-[#9B1C2E] align-middle"
                              aria-label={`Open external profile for ${profile.name}`}
                            >
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[#4A4A4A] whitespace-nowrap">
                      {profile.division}
                    </td>
                    <td className="py-3.5 px-4 text-[#4A4A4A] whitespace-nowrap">
                      {profile.nationality}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[12px] tabular-nums text-[#0E0E0E] whitespace-nowrap">
                      {profile.heightLabel}
                    </td>
                    <td className="py-3.5 px-4 text-[12px] text-[#686868] max-w-[260px] truncate">
                      {profile.highlights.slice(0, 2).join(' · ')}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onToggleShortlist(profile.id)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-medium border transition-colors cursor-pointer ${
                          saved
                            ? 'bg-[#9B1C2E] text-white border-[#9B1C2E]'
                            : 'bg-transparent text-[#0E0E0E] border-[#D6D6D2] hover:border-[#0E0E0E]'
                        }`}
                      >
                        {saved ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>Cast</span>
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Controls */}
      {filtered.length > PAGE_SIZE && (
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {hasMore ? (
            <>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-6 py-3 text-[13px] font-medium bg-[#0E0E0E] text-white hover:bg-[#9B1C2E] transition-colors cursor-pointer min-h-[44px]"
              >
                Load More Profiles ({filtered.length - visibleCount} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filtered.length)}
                className="px-6 py-3 text-[13px] font-medium border border-[#D6D6D2] text-[#0E0E0E] hover:border-[#0E0E0E] transition-colors cursor-pointer min-h-[44px]"
              >
                Show All {filtered.length}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setVisibleCount(PAGE_SIZE);
                document.getElementById('roster')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 text-[13px] font-medium border border-[#D6D6D2] text-[#0E0E0E] hover:border-[#0E0E0E] transition-colors cursor-pointer min-h-[44px]"
            >
              Collapse to First {PAGE_SIZE}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
