import { CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CampaignInquiry } from '../types/talent';

interface InquirySectionProps {
  onSubmitInquiry: (inquiry: Omit<CampaignInquiry, 'id' | 'submittedAt'>) => void;
  onOpenHistory: () => void;
}

export function InquirySection({ onSubmitInquiry, onOpenHistory }: InquirySectionProps) {
  const [brandName, setBrandName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [campaignType, setCampaignType] = useState('Brand Campaign Booking');
  const [location, setLocation] = useState('');
  const [budgetRange, setBudgetRange] = useState('$25k – $75k');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitted(null);

    if (!brandName.trim() || !contactName.trim() || !email.trim()) {
      setError('Please complete your organization or name, contact name, and email.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    onSubmitInquiry({
      brandName: brandName.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      campaignType,
      location: location.trim() || 'Global / Remote',
      budgetRange,
      targetDates: 'To be confirmed',
      brief: brief.trim() || 'Direct representation or campaign inquiry.',
      talentNames: [],
    });

    setSubmitted(brandName.trim());
    setBrandName('');
    setContactName('');
    setEmail('');
    setLocation('');
    setBrief('');
  };

  return (
    <section
      id="inquire"
      className="bg-white border-t border-[#E4E4E0] py-16 sm:py-24"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-[12px] font-medium tracking-[0.06em] text-[#686868]">
            Booking &amp; Representation
          </p>
          <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.01em] text-[#0E0E0E] leading-[1.06] text-balance">
            Commission a campaign or submit a profile
          </h2>
          <p className="mt-4 text-[15px] text-[#4A4A4A] leading-relaxed">
            Reach the Miranda Merchbish booking desk for commercial shoots, runway holds,
            digital creator collaborations, or editorial and literary partnerships.
          </p>

          <dl className="mt-8 border-t border-[#E4E4E0] divide-y divide-[#E4E4E0] text-[13px]">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#686868]">Booking Desks</dt>
              <dd className="text-[#0E0E0E] text-right">New York · Paris · Milan · London</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#686868]">Asia-Pacific Desk</dt>
              <dd className="text-[#0E0E0E] text-right">New Delhi · Tokyo · Sydney</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#686868]">General Desk</dt>
              <dd className="text-[#0E0E0E] font-mono text-[12px] text-right">
                bookings@mirandamerchbish.com
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 bg-[#FAFAFA] border border-[#E4E4E0] p-6 sm:p-9">
          {submitted && (
            <div className="mb-6 p-4 bg-[#F3F7F4] border border-[#C6DEC9] text-[#1D4024] text-[13px] flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Inquiry saved for {submitted}.</p>
                  <p className="mt-1 text-[12px]">
                    You can review all recorded briefs inside the Casting List drawer.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenHistory}
                className="text-[12px] font-medium underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                View briefs
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-[12px] font-medium text-[#4A4A4A]">
                  Brand / Organization *
                </span>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="House, agency, or publication"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none min-h-[44px]"
                  required
                />
              </label>

              <label className="block">
                <span className="text-[12px] font-medium text-[#4A4A4A]">Contact Name *</span>
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none min-h-[44px]"
                  required
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-[12px] font-medium text-[#4A4A4A]">Email Address *</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none min-h-[44px]"
                  required
                />
              </label>

              <label className="block">
                <span className="text-[12px] font-medium text-[#4A4A4A]">Inquiry Type</span>
                <select
                  value={campaignType}
                  onChange={(e) => setCampaignType(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none min-h-[44px]"
                >
                  <option>Brand Campaign Booking</option>
                  <option>Runway Show Casting</option>
                  <option>Digital / Instagram Collaboration</option>
                  <option>Editorial / Press Feature</option>
                  <option>Model Representation Application</option>
                  <option>Author / Keynote Partnership</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-[12px] font-medium text-[#4A4A4A]">Market / City</span>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Milan, London, Mumbai"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none min-h-[44px]"
                />
              </label>

              <label className="block">
                <span className="text-[12px] font-medium text-[#4A4A4A]">Estimated Budget</span>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none min-h-[44px]"
                >
                  <option>Under $25k</option>
                  <option>$25k – $75k</option>
                  <option>$75k – $200k</option>
                  <option>$200k+</option>
                  <option>Representation Inquiry</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-[12px] font-medium text-[#4A4A4A]">Project Details</span>
              <textarea
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share preferred talent, shoot schedule, deliverables, and usage regions..."
                className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#D6D6D2] focus:border-[#0E0E0E] outline-none resize-y"
              />
            </label>

            {error && (
              <p role="alert" className="text-[13px] font-medium text-[#9B1C2E]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="px-7 py-3 text-[13px] font-medium bg-[#0E0E0E] text-white hover:bg-[#9B1C2E] transition-colors cursor-pointer min-h-[46px]"
            >
              Send Booking Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
