export function Footer() {
  return (
    <footer className="border-t border-[#E4E4E0] bg-[#FAFAFA] text-[#0E0E0E]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/Miranda_Merchbish_a7faf653.png"
              alt="Miranda Merchbish monogram"
              className="w-11 h-11 object-contain mix-blend-multiply shrink-0"
            />
            <div>
              <p className="font-editorial text-2xl font-semibold leading-none">
                Miranda Merchbish
              </p>
              <p className="mt-1 text-[12px] text-[#686868]">
                Global Modelling &amp; Talent Marketing
              </p>
            </div>
          </div>
          <p className="mt-4 text-[13px] text-[#4A4A4A] max-w-[42ch] leading-relaxed">
            Representing iconic supermodels, contemporary runway leaders, digital petite
            creators, and cultural authors for worldwide fashion and brand campaigns.
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[12px] font-semibold tracking-[0.06em] text-[#0E0E0E]">
            Directory
          </h3>
          <ul className="mt-3 space-y-2 text-[13px] text-[#4A4A4A]">
            <li>
              <a href="#featured" className="hover:text-[#9B1C2E] transition-colors">
                Featured Profiles
              </a>
            </li>
            <li>
              <a href="#roster" className="hover:text-[#9B1C2E] transition-colors">
                Full 106-Profile Roster
              </a>
            </li>
            <li>
              <a href="#divisions" className="hover:text-[#9B1C2E] transition-colors">
                Marketing Divisions
              </a>
            </li>
            <li>
              <a href="#inquire" className="hover:text-[#9B1C2E] transition-colors">
                Booking Desk
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-[12px] font-semibold tracking-[0.06em] text-[#0E0E0E]">
            Representation Hubs
          </h3>
          <p className="mt-3 text-[13px] text-[#4A4A4A] leading-relaxed">
            New York · Paris · Milan · London · New Delhi · Tokyo · Sydney · São Paulo
          </p>
          <p className="mt-4 text-[12px] text-[#686868]">
            Verified public links for featured profiles open directly in a new tab.
          </p>
        </div>
      </div>

      <div className="border-t border-[#E4E4E0]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#686868]">
          <p>© {new Date().getFullYear()} Miranda Merchbish. All rights reserved.</p>
          <p>Editorial Talent Archive · 100+ Genuine Models &amp; Featured Profiles</p>
        </div>
      </div>
    </footer>
  );
}
