import { CheckCircle2, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CampaignInquiry, TalentProfile } from '../types/talent';

interface CastingDrawerProps {
  open: boolean;
  shortlistedProfiles: TalentProfile[];
  inquiries: CampaignInquiry[];
  onClose: () => void;
  onRemoveTalent: (id: string) => void;
  onClearShortlist: () => void;
  onSubmitInquiry: (inquiry: Omit<CampaignInquiry, 'id' | 'submittedAt'>) => void;
}

export function CastingDrawer({
  open,
  shortlistedProfiles,
  inquiries,
  onClose,
  onRemoveTalent,
  onClearShortlist,
  onSubmitInquiry,
}: CastingDrawerProps) {
  const [activeTab, setActiveTab] = useState<'shortlist' | 'history'>('shortlist');
  const [brandName, setBrandName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [campaignType, setCampaignType] = useState('Editorial Campaign');
  const [location, setLocation] = useState('Paris / New York');
  const [budgetRange, setBudgetRange] = useState('$25k – $75k');
  const [targetDates, setTargetDates] = useState('');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submittedBrand, setSubmittedBrand] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!brandName.trim() || !contactName.trim() || !email.trim()) {
      setError('Please enter your brand name, contact name, and email address.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      setError('Please provide a valid work email address.');
      return;
    }

    if (shortlistedProfiles.length === 0) {
      setError('Select at least one profile from the roster before sending a brief.');
      return;
    }

    onSubmitInquiry({
      brandName: brandName.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      campaignType,
      location: location.trim() || 'To be confirmed',
      budgetRange,
      targetDates: targetDates.trim() || 'Flexible',
      brief: brief.trim() || 'Campaign casting availability request.',
      talentNames: shortlistedProfiles.map((p) => p.name),
    });

    setSubmittedBrand(brandName.trim());
    setBrandName('');
    setContactName('');
    setEmail('');
    setTargetDates('');
    setBrief('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55"
      role="dialog"
      aria-modal="true"
      aria-label="Casting list and booking drawer"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[520px] h-full bg-white text-[#0E0E0E] border-l border-[#D6D6D2] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-[#E4E4E0]">
          <div>
            <h2 className="font-editorial text-2xl font-medium leading-none">
              Casting List
            </h2>
            <p className="mt-1 text-[12px] text-[#686868] tabular-nums">
              {shortlistedProfiles.length} selected · {inquiries.length} saved inquiries
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close casting drawer"
            className="inline-flex items-center justify-center w-9 h-9 border border-[#D6D6D2] hover:border-[#0E0E0E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Segmented tab control */}
        <div className="px-6 py-3 border-b border-[#E4E4E0] flex items-center gap-2 bg-[#FAFAFA]">
          <button
            type="button"
            onClick={() => {
              setActiveTab('shortlist');
              setSubmittedBrand(null);
            }}
            className={`px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'shortlist'
                ? 'bg-[#0E0E0E] text-white'
                : 'text-[#4A4A4A] hover:text-[#0E0E0E]'
            }`}
          >
            Shortlist ({shortlistedProfiles.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'history'
                ? 'bg-[#0E0E0E] text-white'
                : 'text-[#4A4A4A] hover:text-[#0E0E0E]'
            }`}
          >
            Sent Briefs ({inquiries.length})
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto editorial-scroll p-6">
          {activeTab === 'shortlist' ? (
            <>
              {submittedBrand && (
                <div className="mb-6 p-4 bg-[#F3F7F4] border border-[#C6DEC9] text-[#1D4024] text-[13px] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Booking brief recorded for {submittedBrand}.</p>
                    <p className="mt-1 text-[12px]">
                      Saved locally in your Sent Briefs tab. Our booking desk uses this roster
                      selection to prepare availability holds and rate cards.
                    </p>
                  </div>
                </div>
              )}

              {shortlistedProfiles.length === 0 ? (
                <div className="py-10 text-center border border-dashed border-[#D6D6D2] px-6">
                  <p className="font-editorial text-2xl text-[#0E0E0E]">
                    Your casting list is empty
                  </p>
                  <p className="mt-2 text-[13px] text-[#686868] leading-relaxed">
                    Browse the Miranda Merchbish roster and click Cast on any model or author
                    profile to assemble your campaign shortlist.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 px-5 py-2.5 text-[12px] font-medium bg-[#0E0E0E] text-white hover:bg-[#9B1C2E] transition-colors cursor-pointer"
                  >
                    Return to Roster
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-semibold text-[#0E0E0E]">
                      Selected Talent
                    </span>
                    <button
                      type="button"
                      onClick={onClearShortlist}
                      className="text-[12px] text-[#686868] hover:text-[#9B1C2E] underline underline-offset-4 cursor-pointer"
                    >
                      Clear all
                    </button>
                  </div>

                  <ul className="divide-y divide-[#E4E4E0] border-y border-[#E4E4E0]">
                    {shortlistedProfiles.map((profile) => (
                      <li
                        key={profile.id}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {profile.photoUrl ? (
                            <img
                              src={profile.photoUrl}
                              alt={profile.name}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-10 h-12 object-cover object-top bg-[#121212] shrink-0 border border-[#E4E4E0]"
                            />
                          ) : (
                            <span className="w-10 h-12 bg-[#121212] text-white font-editorial text-base flex items-center justify-center shrink-0">
                              {profile.monogram}
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="text-[14px] font-medium text-[#0E0E0E] truncate">
                              {profile.name}
                            </p>
                            <p className="text-[12px] text-[#686868] truncate">
                              {profile.division} · {profile.heightLabel}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveTalent(profile.id)}
                          aria-label={`Remove ${profile.name}`}
                          className="p-2 text-[#686868] hover:text-[#9B1C2E] cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  {/* Campaign Booking Brief Form */}
                  <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
                    <h3 className="font-editorial text-2xl font-medium text-[#0E0E0E]">
                      Submit Campaign Brief
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-[12px] text-[#4A4A4A] font-medium">
                          Brand / Agency *
                        </span>
                        <input
                          type="text"
                          value={brandName}
                          onChange={(e) => setBrandName(e.target.value)}
                          placeholder="e.g. Maison Laurent"
                          className="mt-1 w-full px-3 py-2 text-[13px] border border-[#D6D6D2] bg-white focus:border-[#0E0E0E] outline-none"
                          required
                        />
                      </label>

                      <label className="block">
                        <span className="text-[12px] text-[#4A4A4A] font-medium">
                          Contact Name *
                        </span>
                        <input
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Your full name"
                          className="mt-1 w-full px-3 py-2 text-[13px] border border-[#D6D6D2] bg-white focus:border-[#0E0E0E] outline-none"
                          required
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="text-[12px] text-[#4A4A4A] font-medium">
                        Work Email *
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="casting@brand.com"
                        className="mt-1 w-full px-3 py-2 text-[13px] border border-[#D6D6D2] bg-white focus:border-[#0E0E0E] outline-none"
                        required
                      />
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-[12px] text-[#4A4A4A] font-medium">
                          Campaign Type
                        </span>
                        <select
                          value={campaignType}
                          onChange={(e) => setCampaignType(e.target.value)}
                          className="mt-1 w-full px-3 py-2 text-[13px] border border-[#D6D6D2] bg-white focus:border-[#0E0E0E] outline-none"
                        >
                          <option>Editorial Campaign</option>
                          <option>Runway Show Booking</option>
                          <option>Digital / Social Partnership</option>
                          <option>Commercial &amp; E-Commerce</option>
                          <option>Brand Ambassadorship</option>
                          <option>Author / Keynote Event</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-[12px] text-[#4A4A4A] font-medium">
                          Production Budget
                        </span>
                        <select
                          value={budgetRange}
                          onChange={(e) => setBudgetRange(e.target.value)}
                          className="mt-1 w-full px-3 py-2 text-[13px] border border-[#D6D6D2] bg-white focus:border-[#0E0E0E] outline-none"
                        >
                          <option>Under $25k</option>
                          <option>$25k – $75k</option>
                          <option>$75k – $200k</option>
                          <option>$200k+</option>
                        </select>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-[12px] text-[#4A4A4A] font-medium">
                          Shoot Location
                        </span>
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="City / Studio"
                          className="mt-1 w-full px-3 py-2 text-[13px] border border-[#D6D6D2] bg-white focus:border-[#0E0E0E] outline-none"
                        />
                      </label>

                      <label className="block">
                        <span className="text-[12px] text-[#4A4A4A] font-medium">
                          Target Dates
                        </span>
                        <input
                          type="text"
                          value={targetDates}
                          onChange={(e) => setTargetDates(e.target.value)}
                          placeholder="e.g. February 2027"
                          className="mt-1 w-full px-3 py-2 text-[13px] border border-[#D6D6D2] bg-white focus:border-[#0E0E0E] outline-none"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="text-[12px] text-[#4A4A4A] font-medium">
                        Creative Brief
                      </span>
                      <textarea
                        rows={3}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Usage rights, shoot deliverables, and timeline details..."
                        className="mt-1 w-full px-3 py-2 text-[13px] border border-[#D6D6D2] bg-white focus:border-[#0E0E0E] outline-none resize-y"
                      />
                    </label>

                    {error && (
                      <p role="alert" className="text-[12px] text-[#9B1C2E] font-medium">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 px-5 text-[13px] font-medium bg-[#0E0E0E] text-white hover:bg-[#9B1C2E] transition-colors cursor-pointer min-h-[44px]"
                    >
                      Save Booking Brief
                    </button>
                  </form>
                </>
              )}
            </>
          ) : inquiries.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-editorial text-2xl text-[#0E0E0E]">No briefs submitted yet</p>
              <p className="mt-2 text-[13px] text-[#686868]">
                Campaign inquiries saved from your shortlist or the main inquiry form will appear
                here.
              </p>
            </div>
          ) : (
            <ul className="space-y-5">
              {inquiries.map((inq) => (
                <li
                  key={inq.id}
                  className="p-4 border border-[#E4E4E0] bg-[#FAFAFA] text-[13px]"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-editorial text-xl font-medium text-[#0E0E0E]">
                      {inq.brandName}
                    </h4>
                    <span className="font-mono text-[11px] text-[#686868] tabular-nums">
                      {inq.submittedAt}
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-[#686868]">
                    {inq.campaignType} · {inq.location} · {inq.budgetRange}
                  </p>
                  <p className="mt-2 text-[#333333] leading-relaxed">{inq.brief}</p>
                  <p className="mt-2.5 pt-2.5 border-t border-[#E4E4E0] text-[12px] text-[#4A4A4A]">
                    <span className="font-medium text-[#0E0E0E]">Talent:</span>{' '}
                    {inq.talentNames.length > 0 ? inq.talentNames.join(', ') : 'General inquiry'}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
