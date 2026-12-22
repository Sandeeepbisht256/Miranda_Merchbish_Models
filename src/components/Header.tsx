import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  shortlistCount: number;
  onOpenCasting: () => void;
}

const NAV_LINKS = [
  { href: '#featured', label: 'Featured' },
  { href: '#roster', label: 'Roster' },
  { href: '#divisions', label: 'Divisions' },
  { href: '#inquire', label: 'Inquire' },
];

export function Header({ shortlistCount, onOpenCasting }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E4E4E0]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark with attached logo */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[#0E0E0E] whitespace-nowrap shrink-0"
        >
          <img
            src="/assets/aistudio/Miranda_Merchbish_a7faf653.png"
            alt="Miranda Merchbish logo"
            className="w-8 h-8 object-contain shrink-0 mix-blend-multiply"
          />
          <span className="font-editorial text-[1.4rem] font-semibold tracking-[0.02em] leading-none">
            Miranda Merchbish
          </span>
        </a>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#4A4A4A]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0E0E0E] hover:underline underline-offset-8 decoration-[#9B1C2E] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCasting}
            className="px-4 py-2 text-[12px] font-medium tracking-[0.02em] bg-[#0E0E0E] text-white hover:bg-[#9B1C2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
          >
            Casting List{shortlistCount > 0 ? ` (${shortlistCount})` : ''}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D6D6D2] text-[#0E0E0E] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E4E4E0] bg-[#FAFAFA] px-5 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm font-medium text-[#0E0E0E] border-b border-[#EFEFEB] last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
