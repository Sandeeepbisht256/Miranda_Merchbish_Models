import { ArrowDownRight } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CastingDrawer } from './components/CastingDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InquirySection } from './components/InquirySection';
import { MarketingDivisions } from './components/MarketingDivisions';
import { RosterDirectory } from './components/RosterDirectory';
import { TalentCard } from './components/TalentCard';
import { TalentModal } from './components/TalentModal';
import { ALL_PROFILES, FEATURED_PROFILES } from './data/models';
import { CampaignInquiry, Division, TalentProfile } from './types/talent';

const SHORTLIST_STORAGE_KEY = 'miranda_merchbish_shortlist_v1';
const INQUIRIES_STORAGE_KEY = 'miranda_merchbish_inquiries_v1';

const MARQUEE_NAMES = [
  'Author Sandeep Bisht',
  'Valentina Sampaio',
  'Liv • Pocket Rocket',
  'Naomi Campbell',
  'Andreja Pejić',
  'Hunter Schafer',
  'Kate Moss',
  'Gisele Bündchen',
  'Anok Yai',
  'Liu Wen',
  'Alton Mason',
  'Alex Consani',
];

export default function App() {
  const [selectedDivision, setSelectedDivision] = useState<Division | 'All'>('All');
  const [activeProfile, setActiveProfile] = useState<TalentProfile | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [inquiries, setInquiries] = useState<CampaignInquiry[]>(() => {
    try {
      const saved = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlistIds));
    } catch {
      // ignore storage quota errors
    }
  }, [shortlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // ignore storage quota errors
    }
  }, [inquiries]);

  const shortlistSet = useMemo(() => new Set(shortlistIds), [shortlistIds]);

  const shortlistedProfiles = useMemo(
    () => ALL_PROFILES.filter((p) => shortlistSet.has(p.id)),
    [shortlistSet]
  );

  const uniqueNationalityCount = useMemo(
    () => new Set(ALL_PROFILES.map((p) => p.nationality)).size,
    []
  );

  const modelOnlyCount = useMemo(
    () => ALL_PROFILES.filter((p) => p.division !== 'Authors & Creators').length,
    []
  );

  const handleToggleShortlist = useCallback((profileId: string) => {
    setShortlistIds((prev) =>
      prev.includes(profileId) ? prev.filter((id) => id !== profileId) : [...prev, profileId]
    );
  }, []);

  const handleClearShortlist = useCallback(() => {
    setShortlistIds([]);
  }, []);

  const handleSubmitInquiry = useCallback(
    (payload: Omit<CampaignInquiry, 'id' | 'submittedAt'>) => {
      const record: CampaignInquiry = {
        ...payload,
        id: `inq-${Date.now()}`,
        submittedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };
      setInquiries((prev) => [record, ...prev]);
    },
    []
  );

  const handlePrevProfile = useCallback(() => {
    if (!activeProfile) return;
    const idx = ALL_PROFILES.findIndex((p) => p.id === activeProfile.id);
    const prevIdx = (idx - 1 + ALL_PROFILES.length) % ALL_PROFILES.length;
    setActiveProfile(ALL_PROFILES[prevIdx]);
  }, [activeProfile]);

  const handleNextProfile = useCallback(() => {
    if (!activeProfile) return;
    const idx = ALL_PROFILES.findIndex((p) => p.id === activeProfile.id);
    const nextIdx = (idx + 1) % ALL_PROFILES.length;
    setActiveProfile(ALL_PROFILES[nextIdx]);
  }, [activeProfile]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#0E0E0E]">
      <Header
        shortlistCount={shortlistIds.length}
        onOpenCasting={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left column: Headline & Single Primary Action */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2 sm:py-6">
              <div>
                <p className="text-[12px] font-medium tracking-[0.06em] text-[#686868]">
                  Global Modelling &amp; Talent Representation
                </p>

                <h1 className="mt-4 font-editorial font-medium text-[#0E0E0E] text-[clamp(2.65rem,5vw,4.6rem)] leading-[1.02] tracking-[-0.015em] text-balance">
                  Genuine icons, runway talent, and modern voices.
                </h1>

                <p className="mt-6 text-[16px] text-[#4A4A4A] leading-relaxed max-w-[54ch]">
                  Miranda Merchbish curates a booking-ready roster of over one hundred genuine
                  fashion models, couture icons, petite digital creators, and featured authors
                  for editorial, campaign, and global brand marketing.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#roster"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-[13px] font-medium bg-[#0E0E0E] text-white hover:bg-[#9B1C2E] transition-colors whitespace-nowrap min-h-[46px]"
                >
                  <span>Explore Full Roster</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#featured"
                  className="text-[13px] font-medium text-[#0E0E0E] hover:text-[#9B1C2E] underline underline-offset-8 decoration-[#C8C8C2] hover:decoration-[#9B1C2E] transition-colors whitespace-nowrap"
                >
                  View Featured Profiles
                </a>
              </div>
            </div>

            {/* Right column: Architectural Brand Monogram Plate */}
            <div className="lg:col-span-5 flex">
              <div className="w-full bg-white border border-[#E4E4E0] p-7 sm:p-10 flex flex-col justify-between min-h-[360px] lg:min-h-[460px]">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#686868] tracking-[0.06em]">
                  <span>Edition 2026</span>
                  <span>Talent Index</span>
                </div>

                <div className="my-6 flex items-center justify-center">
                  <img
                    src="/assets/aistudio/Miranda_Merchbish_a7faf653.png"
                    alt="Miranda Merchbish official monogram logo"
                    className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
                  />
                </div>

                <div className="pt-4 border-t border-[#E4E4E0] flex items-end justify-between gap-4">
                  <div>
                    <p className="font-editorial text-xl font-medium text-[#0E0E0E] leading-none">
                      Miranda Merchbish
                    </p>
                    <p className="mt-1 text-[12px] text-[#686868]">
                      Paris · Milan · New York · London · New Delhi
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#9B1C2E] tabular-nums whitespace-nowrap shrink-0">
                    001–106
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column editorial strip directly below hero split */}
          <div className="mt-12 pt-8 border-t border-[#E4E4E0] grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="font-editorial text-4xl sm:text-[2.75rem] font-medium leading-none text-[#0E0E0E] tabular-nums">
                {ALL_PROFILES.length}
              </p>
              <p className="mt-2 text-[12px] text-[#686868]">Total Roster Profiles</p>
            </div>
            <div>
              <p className="font-editorial text-4xl sm:text-[2.75rem] font-medium leading-none text-[#0E0E0E] tabular-nums">
                {modelOnlyCount}
              </p>
              <p className="mt-2 text-[12px] text-[#686868]">Genuine Fashion Models</p>
            </div>
            <div>
              <p className="font-editorial text-4xl sm:text-[2.75rem] font-medium leading-none text-[#0E0E0E] tabular-nums">
                {uniqueNationalityCount}
              </p>
              <p className="mt-2 text-[12px] text-[#686868]">Nationalities Represented</p>
            </div>
            <div>
              <p className="font-editorial text-4xl sm:text-[2.75rem] font-medium leading-none text-[#9B1C2E] tabular-nums">
                {FEATURED_PROFILES.length}
              </p>
              <p className="mt-2 text-[12px] text-[#686868]">Featured Spotlight Profiles</p>
            </div>
          </div>
        </section>

        {/* Quiet Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-y border-[#E4E4E0] bg-white overflow-hidden py-3.5"
        >
          <div className="animate-editorial-marquee">
            {[...MARQUEE_NAMES, ...MARQUEE_NAMES].map((name, index) => (
              <span
                key={`${name}-${index}`}
                className="inline-flex items-center whitespace-nowrap font-editorial italic text-[1.15rem] text-[#4A4A4A]"
              >
                <span>{name}</span>
                <span className="mx-6 text-[#9B1C2E] not-italic text-[10px]">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* Featured Spotlight Profiles (All 6 User-Requested Profiles) */}
        <section
          id="featured"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <div>
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#9B1C2E]">
                Spotlight Roster
              </p>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.01em] text-[#0E0E0E] leading-[1.06]">
                Featured Profiles
              </h2>
              <p className="mt-2.5 text-[15px] text-[#4A4A4A] max-w-[60ch]">
                Highlighting our headlining icons, runway pioneers, petite digital talent, and
                featured author profile with verified external links.
              </p>
            </div>
            <p className="text-[12px] text-[#686868] tabular-nums whitespace-nowrap shrink-0">
              Archive No. 001 – 006
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {FEATURED_PROFILES.map((profile) => (
              <TalentCard
                key={profile.id}
                profile={profile}
                isShortlisted={shortlistSet.has(profile.id)}
                onSelect={setActiveProfile}
                onToggleShortlist={handleToggleShortlist}
                featuredStyle
              />
            ))}
          </div>
        </section>

        {/* Full 106-Profile Interactive Roster Directory */}
        <RosterDirectory
          profiles={ALL_PROFILES}
          shortlistIds={shortlistSet}
          selectedDivision={selectedDivision}
          onDivisionChange={setSelectedDivision}
          onSelectProfile={setActiveProfile}
          onToggleShortlist={handleToggleShortlist}
        />

        {/* Agency Marketing Capabilities */}
        <MarketingDivisions onSelectDivision={setSelectedDivision} />

        {/* Booking & Representation Inquiry Section */}
        <InquirySection
          onSubmitInquiry={handleSubmitInquiry}
          onOpenHistory={() => setDrawerOpen(true)}
        />
      </main>

      <Footer />

      {/* Profile Dossier Lightbox Modal */}
      <TalentModal
        profile={activeProfile}
        isShortlisted={activeProfile ? shortlistSet.has(activeProfile.id) : false}
        onClose={() => setActiveProfile(null)}
        onPrev={handlePrevProfile}
        onNext={handleNextProfile}
        onToggleShortlist={handleToggleShortlist}
      />

      {/* Persistent Casting List & Booking Brief Drawer */}
      <CastingDrawer
        open={drawerOpen}
        shortlistedProfiles={shortlistedProfiles}
        inquiries={inquiries}
        onClose={() => setDrawerOpen(false)}
        onRemoveTalent={handleToggleShortlist}
        onClearShortlist={handleClearShortlist}
        onSubmitInquiry={handleSubmitInquiry}
      />
    </div>
  );
}
