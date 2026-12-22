import { ArrowRight } from 'lucide-react';
import { Division } from '../types/talent';

interface MarketingDivisionsProps {
  onSelectDivision: (division: Division) => void;
}

const CAPABILITIES: {
  num: string;
  title: string;
  description: string;
  division: Division;
  span: string;
  metric: string;
  metricDetail: string;
}[] = [
  {
    num: '01.',
    title: 'Global Runway & Couture Casting',
    description:
      'Direct booking coordination for Paris, Milan, London, and New York fashion weeks—spanning legacy supermodels, contemporary openers, and historic debuts.',
    division: 'Runway',
    span: 'lg:col-span-7',
    metric: '105',
    metricDetail: 'Verified runway, editorial, commercial, curve, petite, and menswear models',
  },
  {
    num: '02.',
    title: 'Editorial & Luxury Campaigns',
    description:
      'Multi-territory usage negotiation, cover placement, and creative direction pairing for fashion houses, fragrance launches, and print monographs.',
    division: 'Editorial',
    span: 'lg:col-span-5',
    metric: '38',
    metricDetail: 'Countries and nationalities represented across five regions',
  },
  {
    num: '03.',
    title: 'Digital & Petite Creators',
    description:
      'High-conversion social partnerships, styling reels, and behind-the-scenes lookbooks featuring petite and digital-first talent like Liv • Pocket Rocket.',
    division: 'Petite',
    span: 'lg:col-span-5',
    metric: '8',
    metricDetail: 'Dedicated talent and marketing divisions ready to filter and cast',
  },
  {
    num: '04.',
    title: 'Cultural & Author Ambassadors',
    description:
      'Strategic collaborations linking luxury publishing, design institutions, and forward-thinking brands with authors and public thinkers including Author Sandeep Bisht.',
    division: 'Authors & Creators',
    span: 'lg:col-span-7',
    metric: '24h',
    metricDetail: 'Standard casting shortlist turnaround for commercial production briefs',
  },
];

export function MarketingDivisions({ onSelectDivision }: MarketingDivisionsProps) {
  const handleJump = (division: Division) => {
    onSelectDivision(division);
    document.getElementById('roster')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="divisions"
      className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24 border-t border-[#E4E4E0]"
    >
      <div className="max-w-[680px]">
        <p className="text-[12px] font-medium tracking-[0.06em] text-[#686868]">
          Agency Capabilities
        </p>
        <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.01em] text-[#0E0E0E] leading-[1.06] text-balance">
          Casting engineered for modern fashion marketing
        </h2>
        <p className="mt-3 text-[15px] text-[#4A4A4A] leading-relaxed">
          Miranda Merchbish unites international supermodel representation with digital creator
          strategy and cultural publishing partnerships under one booking desk.
        </p>
      </div>

      {/* Asymmetric bento layout with hairline borders */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.num}
            className={`${cap.span} bg-white border border-[#E4E4E0] p-7 sm:p-9 flex flex-col justify-between min-h-[260px]`}
          >
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-editorial text-2xl sm:text-[1.9rem] font-medium text-[#0E0E0E] leading-tight">
                  <span className="font-mono text-[14px] text-[#9B1C2E] mr-2.5 tabular-nums">
                    {cap.num}
                  </span>
                  {cap.title}
                </h3>
              </div>
              <p className="mt-3.5 text-[14px] text-[#4A4A4A] leading-relaxed max-w-[54ch]">
                {cap.description}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#EFEFEB] flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-editorial text-3xl font-medium text-[#0E0E0E] leading-none tabular-nums">
                  {cap.metric}
                </p>
                <p className="mt-1 text-[12px] text-[#686868] max-w-[34ch]">
                  {cap.metricDetail}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleJump(cap.division)}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#0E0E0E] hover:text-[#9B1C2E] underline underline-offset-4 decoration-[#C8C8C2] hover:decoration-[#9B1C2E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Browse {cap.division}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
